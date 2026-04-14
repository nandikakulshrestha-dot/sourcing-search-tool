function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Sourcing Tool')
    .addItem('Generate Searches', 'generateSearches')
    .addItem('Clear Outputs', 'clearOutputs')
    .addToUi();
}

function generateSearches() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const jd = sheet.getRange('B1').getValue().toString().trim();

  if (!jd) {
    SpreadsheetApp.getUi().alert('Please paste a Job Description in cell B1 first.');
    return;
  }

  // Show loading status
  sheet.getRange('B3').setValue('Generating...');
  sheet.getRange('B5').setValue('Generating...');
  sheet.getRange('B7').setValue('Generating...');
  SpreadsheetApp.flush();

  const apiKey = PropertiesService.getScriptProperties().getProperty('ANTHROPIC_API_KEY');

  const prompt = `You are an expert executive search researcher. Analyze this job description and return ONLY a JSON object with exactly these keys:
- "linkedin": A LinkedIn boolean search string using OR/AND/NOT and quotes for exact phrases. Include job titles, skills, companies if relevant. Make it practical and ready to paste into LinkedIn Recruiter or basic search.
- "xray": A Google X-ray search string to find LinkedIn profiles, using site:linkedin.com/in/ with relevant boolean operators and keywords.
- "tips": A numbered plain text list of 5 specific sourcing strategy tips for this role. Each tip on a new line starting with 1. 2. 3. etc. Max 2 sentences each.

Return ONLY valid JSON. No markdown, no backticks, no explanation.

Job Description:
${jd}`;

  const payload = {
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    messages: [{ role: 'user', content: prompt }]
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try {
    const response = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', options);
    const data = JSON.parse(response.getContentText());

    if (data.error) {
      SpreadsheetApp.getUi().alert('API Error: ' + data.error.message);
      return;
    }

    const text = data.content[0].text;
    const parsed = JSON.parse(text);

    sheet.getRange('B3').setValue(parsed.linkedin);
    sheet.getRange('B5').setValue(parsed.xray);
    sheet.getRange('B7').setValue(parsed.tips);

    // Auto-wrap text in output cells
    sheet.getRange('B3:B7').setWrap(true);

    SpreadsheetApp.getUi().alert('Done! Your searches are ready.');

  } catch (err) {
    SpreadsheetApp.getUi().alert('Something went wrong: ' + err.message);
  }
}

function clearOutputs() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.getRange('B1').clearContent();
  sheet.getRange('B3').clearContent();
  sheet.getRange('B5').clearContent();
  sheet.getRange('B7').clearContent();
}
