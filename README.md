# sourcing-search-tool
Automated LinkedIn Boolean and X-ray search generator for recruiters and sourcers

# Sourcing Search Tool

An automated candidate search tool that generates LinkedIn Boolean searches, Google X-ray searches, and sourcing strategy tips from any job description — built with Google Apps Script and the Anthropic Claude API. I built this tool to automate the process of creating keyword specific searches, to reduce the time to go through a job description.

## What it does
- Paste any job description into a Google Sheet
- Auto-generates a LinkedIn Boolean search string
- Auto-generates a Google X-ray search string
- Provides 5 tailored sourcing strategy tips

## Setup Instructions

### 1. Get your Anthropic API key
- Go to console.anthropic.com
- Navigate to API Keys → Create Key
- Add $5 credits under Billing

### 2. Set up the Google Sheet
- Create a new Google Sheet
- Add labels: A1=Job Description, A3=LinkedIn Boolean, A5=Google X-ray, A7=Sourcing Tips

### 3. Set up Apps Script
- Go to Extensions → Apps Script
- Paste the contents of Code.gs
- Go to Project Settings → Script Properties
- Add property: ANTHROPIC_API_KEY = your key here

### 4. Run it
- Refresh the Google Sheet
- Paste JD into B1
- Click Sourcing Tool → Generate Searches

## Built with
- Google Apps Script
- Anthropic Claude API (claude-sonnet-4-20250514)

## Author
Nandika Kulshrestha — Talent Acquisition
LinkedIn - https://www.linkedin.com/in/nandika-kulshrestha-5a2b9553/

## Roadmap
- [ ] Outreach message generator
- [ ] Target company suggestions
- [ ] Ideal candidate profile builder
- [ ] Export results to email

## Who is this for?
Sourcers, executive search researchers, and talent acquisition & recruiter teams 
who want to cut boolean search building time from 20 minutes to 20 seconds.
