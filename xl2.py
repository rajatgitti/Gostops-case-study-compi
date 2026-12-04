import json
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter as L
D2=json.load(open('../analysis/data/strategies_slide2.json'));D3=json.load(open('../analysis/data/strategies_slide3.json'));D1=json.load(open('../analysis/data/survey_summary.json'))
EN={'seo':'SEO & CONTENT','com':'COMMUNITY','cre':'CREATOR','exp':'EXPERIENCE','par':'PARTNERSHIP','acc':'ACCESS & CONVERSION'}
hf=Font(bold=True,color='FFFFFF');hfill=PatternFill('solid',fgColor='1B2A5E');blue=Font(color='0000FF');wrap=Alignment(wrap_text=True,vertical='top')
wb=Workbook()
def scores(ws,title,note,crit,weights,rows,extra_hdr):
    ws['A1']=title;ws['A1'].font=Font(bold=True,size=14);ws['A2']=note
    ws.append([]);ws.append(['','','Weight %']+weights+['=SUM(D4:%s4)'%L(3+len(weights))])
    for c in range(4,4+len(weights)):ws.cell(4,c).font=blue
    ws.append(['#','Group','Strategy']+crit+['Score /100']+extra_hdr)
    for c in ws[5]:c.font=hfill and hf;c.fill=hfill;c.alignment=Alignment(wrap_text=True,vertical='center')
    k=len(weights)
    for i,r in enumerate(rows):
        rr=6+i;ws.append([r[0],r[1],r[2]]+r[3]+[f'=SUMPRODUCT(D{rr}:{L(3+k)}{rr},$D$4:${L(3+k)}$4)/10']+r[4])
        for c in range(4,4+k):ws.cell(rr,c).font=blue
        ws.cell(rr,4+k).number_format='0.0'
    ws.row_dimensions[5].height=34;ws.freeze_panes='D6'
    for c,w in zip(range(1,12+k),[4,26,38]+[11]*k+[11,12,10]):ws.column_dimensions[L(c)].width=w
ws=wb.active;ws.title='Slide3 Scores'
scores(ws,'Slide 3: goSTOPS Kasol PLUS strategy scoring (16 strategies)','Ratings 1–10 (blue = editable team estimates) × weights → score out of 100. Score = SUMPRODUCT(ratings, weights)/10.',['Booking potential','Gen Z relevance','Cost-effectiveness','Scalability','Execution feasibility','Long-term brand value'],list(D3['weights'].values()),
 [[i['id'],D3['pillars'][i['pillar']],i['label'],i['ratings'],[i['horizon'],i['tag']]] for i in D3['items']],['Horizon (ST/LT)','Tag (Q quick win, R redesign)'])
ws2=wb.create_sheet('Slide2 Scores')
scores(ws2,'Slide 2: marketing engines scoring (17 strategies)','Ratings 1–10 (blue = editable team estimates) × weights → score out of 100.',['Booking potential','Audience fit (20–35)','Feasibility','Cost / ROI','Scalability','Differentiation'],D2['weights'],
 [[i['id'],EN[i['engine']],i['label'],i['ratings'],[i['horizon']]] for i in D2['items']],['Horizon (ST/LT)'])
d3=wb.create_sheet('Slide3 Detail');h=['#','Strategy','Inspired by','Principle','Kasol PLUS adaptation','Est. cost, 6 months (₹, ESTIMATE)','Timeline','Expected outcome','Operational requirements','Main risks','KPIs','Evidence (researched facts / survey counts)','Evidence status']
d3.append(h)
for i in D3['items']:d3.append([i['id'],i['label'],i['company'],i['principle'],i['adaptation'],i['cost'],i['timeline'],i['outcome'],i['ops'],i['risk'],i['kpi'],i['evidence'],i['status']])
d2=wb.create_sheet('Slide2 Detail');d2.append(['#','Strategy','Est. cost, 6 months (₹, ESTIMATE)','Timeline','Expected outcome','Operational requirements','Main risks','KPIs','Evidence / basis'])
for i in D2['items']:d2.append([i['id'],i['label'],i['cost'],i['timeline'],i['outcome'],i['ops'],i['risk'],i['kpi'],i['evidence']])
for w_,wd in ((d3,[4,30,18,26,44,24,26,30,36,40,30,80,30]),(d2,[4,32,24,28,40,40,48,34,70])):
    for c in w_[1]:c.font=hf;c.fill=hfill;c.alignment=Alignment(wrap_text=True,vertical='center')
    for i,w in enumerate(wd,1):w_.column_dimensions[L(i)].width=w
    for row in w_.iter_rows(min_row=2):
        for c in row:c.alignment=wrap
    w_.freeze_panes='C2'
sv=wb.create_sheet('Survey counts');sv.append(['Metric','Count','Out of']);n,f=D1['n'],D1['nFull']
for k,v,o in [('Never heard of goSTOPS',n-D1['heard'],n),('Heard of goSTOPS',D1['heard'],n),('Stayed before',D1['stayed'],n),('Discover via Instagram/YouTube/reels',D1['ig'],n),('Book via MakeMyTrip',D1['mmt'],n),('Barrier: too few reviews/info',D1['barriers']['reviews'],n),('Barrier: prefer hotels/homestays',D1['barriers']['hotels'],n),('Barrier: price',D1['barriers']['price'],n),('Barrier: location',D1['barriers']['location'],n),("Barrier: travel dates don't match",D1['barriers']['dates'],n),('Win: clear pricing',D1['win']['pricing'],f),('Win: food & café on site',D1['win']['food'],f),('Win: verified safe stays',D1['win']['safe'],f),('Win: private balcony rooms',D1['win']['balcony'],f),('Prefer quieter location',D1['dist']['quiet'],f),('OK with easy transport',D1['dist']['transport'],f),('Want walking distance',D1['dist']['walk'],f),('Co-working corner would attract',D1['extra']['cowork'],f),('Ball-pool movie nights would attract',D1['extra']['ballpool'],f),('Board games/karaoke would attract',D1['extra']['boardgames'],f),('Free breakfast would attract',D1['extra']['breakfast'],f),('Guided treks would attract',D1['extra']['treks'],f),('Clean bathrooms "very important"',D1['extra']['cleanVI'],f),('Safety "very important"',D1['extra']['safetyVI'],f),('Want same quality across destinations',D1['extra']['sameQuality'],f),('Want flexible cancellation',D1['extra']['flex'],f),('Want easy online booking',D1['extra']['online'],f),('Prefer mid-range dorm over private room',D1['extra']['midDorm'],f)]:sv.append([k,v,o])
for c in sv[1]:c.font=hf;c.fill=hfill
sv.column_dimensions['A'].width=44
so=wb.create_sheet('Sources');so.append(['Source','Date (as retrieved)','What it supports','Status / limits'])
R=[('Spotify via TechCrunch: Wrapped 2025','4 Dec 2025','200M+ engaged users in 24 h; 500M+ shares (+41% YoY)','Verified; music, not hospitality'),
('Media Ant: Delhi Metro advertising (vendor)','Footer 2026; deck 2024','Station ₹50k–2L/month; pillar ₹40k–1.5L; interior ₹70–74k per coach/month; vendor claims 54% of riders aged 20–30','Vendor-indicative, internally inconsistent: confirm quotes'),
('Business Today: Zoomcar Travel Trends 2025','14 Aug 2025','Trips >7 days +28% (workations); ages 18–25 = 31% of trips (22% prior year)','Self-drive data, not hostels'),
('Skift: who is fueling India\'s hostel demand','18 Dec 2024','Young, budget-conscious, community-seeking travellers drive hostel demand','Company-reported (The Hosteller), no dataset'),
('Adweek: Duolingo owl marketing','8 Apr 2025','Duolingo TikTok: 16.8M followers; playful personality','Brand precedent only'),
('PIB: Drone Rules 2021 / airspace map','25 Aug 2021; map 24 Sep 2021','Green/yellow/red zones; check zone and operator licensing before aerial shoots','Verified; confirm local zone'),
('Google: hotel Business Profile playbook','2025/26 (not stated)','Photos → 42% more direction requests; 90% more likely to visit; reviews are social proof','Google-internal data, not India-specific'),
('FINN Partners × GSIQ, Future of Travel 2025 (PRmoment)','7 May 2025','53% say YouTube vlogs most influential (n=2,000 Indian international leisure travellers)','Verified via article'),
('Kantar × Google, Travel Rewired (Fone Arena)','Date not shown','n=1,000: 59% trust creators; YouTube Shorts influence ~40%','Headline 68% figure not in article body, not used'),
('ETV Bharat: Kullu tourism (UNDP HDR 2025)','4 Nov 2025','Kullu 35.38 lakh tourists in 2024 = 19.6% of Himachal','Verified'),
('Kofluence 2025 Influencer Marketing Report','27 Jun 2025','Micro tier gets 52% of spend; >half of marketers rate best ROI','Preliminary results'),
('Starclinch: influencer fees India','20 Mar 2026','Nano ₹2–15k, micro ₹15–80k, macro ₹80k–5L per post','Vendor guide, indicative'),
('afaqs: Zostel turns 12','1 Jul 2025','Community-led, organic growth; Content Creator Program 2,000+ sign-ups','Verified'),
('The Tribune: Kheerganga camping ban','11 Jul 2024','Forest Dept banned camping "for the time being"','Verified; permission risk'),
('Google Search Central / Google blog: March 2024 spam update','5 Mar 2024 (update 26 Apr 2024)','Scaled content abuse policy applies whether automation, humans or both','Verified'),
('Storyboard18: India\'s Got Latent brand fallout','Date not shown','Brands distanced; XYXX ₹35L/episode deal off','Brand-safety risk only'),
('Own survey: Travel Preferences & Hostel Stays','25–27 Nov 2026','All "own survey" evidence (see Survey counts sheet)','n=7 (6 complete); directional only'),
('Own comparison table: Kasol stays','Provided by team','Stay tiers, rates, Wi-Fi quality, PLUS 3–4 km before market','Team-provided'),
('NOT VERIFIED','—','Red Bull specifics; Zomato push-notification results; local-celebration effectiveness; anime-room appeal; shuttle and most cost figures; Reddit, WhatsApp, retargeting performance','Estimates or hypotheses: do not present as facts')]
for r in R:so.append(list(r))
for c in so[1]:c.font=hf;c.fill=hfill
for i,w in enumerate([58,26,70,50],1):so.column_dimensions[L(i)].width=w
for row in so.iter_rows(min_row=2):
    for c in row:c.alignment=wrap
wb.save('out/Kasol_PLUS_strategy_scoring_backup_v2.xlsx')
