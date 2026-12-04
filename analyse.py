import csv,json,sys
rows=list(csv.reader(open(sys.argv[1],encoding='utf-8-sig')));h,R=rows[0],rows[1:]
col=lambda i:[r[i].strip() for r in R];has=lambda i,k:sum(k.lower() in v.lower() for v in col(i))
n=len(R);full=[r for r in R if r[9].strip()];nf=len(full);fh=lambda i,k:sum(k.lower() in r[i].lower() for r in full)
D=dict(n=n,nFull=nf,heard=sum(v=='Yes' for v in col(5)),stayed=sum(v.startswith('Yes') for v in col(6)),
 ig=sum(('instagram' in v.lower()) or v.lower()=='all' for v in col(2)),mmt=has(4,'MakeMyTrip'),
 barriers=dict(reviews=has(8,'Not enough reviews'),hotels=has(8,'Prefer hotels'),price=has(8,'Price'),location=has(8,'Location'),dates=has(8,"dates don't match")),
 win=dict(pricing=fh(29,'Clear pricing'),food=fh(29,'Food and cafe'),safe=fh(29,'Verified, safe'),balcony=fh(11,'Private rooms with a balcony')),
 dist=dict(quiet=fh(12,'quieter'),transport=fh(12,'easy transport'),walk=fh(12,'walking distance')),
 price=dict(cheaper=fh(13,'Slightly cheaper'),comfort=fh(13,'pay more'),dorm600_1000=fh(25,'600–₹1,000')),
 dontknow=fh(28,"don't know enough"),avgInterest=round(sum(int(v) for v in col(7))/n,1),maxInterest=max(int(v) for v in col(7)),
 extra=dict(ballpool=fh(14,'Would pick it'),boardgames=fh(15,'Would pick it'),cowork=fh(16,'Would pick it'),breakfast=fh(17,'Would pick it'),treks=fh(18,'Would pick it'),
  cleanVI=fh(19,'Very important'),safetyVI=fh(22,'Very important'),sameQuality=fh(29,'Same quality'),flex=fh(29,'Flexible cancellation'),online=fh(29,'Easy online booking'),events=fh(29,'Events and community'),
  midDorm=fh(27,'Mid-range dorm'),privRoom=fh(27,'Private room'),trustBrand=fh(10,'trust')+fh(10,'positive')))
json.dump(D,open(sys.argv[2],'w'),indent=1,ensure_ascii=False);print(json.dumps(D['extra']),D['n'],D['nFull'])
