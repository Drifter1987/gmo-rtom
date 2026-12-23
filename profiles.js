window.CATEGORIES=[
{id:'instagram',name:'Instagram creator',unit:'views',lib:'Reel library',scripts:'DM scripts',
about:'Follow a creator: the reels they post, the word they ask for in the comments, the free asset in the DMs, the list and the launch.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{T:'Tactical value',P:'Personal story',M:'Mindset / life',S:'Money story',E:'Engagement bait',C:'Comment CTA',L:'Lead magnet',O:'Offer / scarcity'},
chips:[['kw','Keyword CTA'],['role:O','Offer'],['m','Money'],['v>=1000000','1M+']],
cal:[['Proof reel','role:T'],['Proof reel','role:T'],['Proof reel','role:T'],['Proof reel','role:T'],['Proof reel','role:T'],['Keyword reel','kw'],['Personal story','role:P']],
calH:'The four-week calendar',calW:'Week',calL:' — launch week'},
{id:'facebook',name:'Facebook page',unit:'views',lib:'Post library',scripts:'Page scripts',
about:'Follow a page: the posts it shares, the hook in the first line, the link in the comments, the page’s offer.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{T:'Tactical value',P:'Personal story',M:'Mindset / life',S:'Money story',E:'Engagement bait',C:'Comment CTA',L:'Lead magnet',O:'Offer / scarcity'},
chips:[['kw','Keyword CTA'],['role:O','Offer'],['m','Money'],['v>=1000000','1M+']],
cal:[['Proof post','role:T'],['Proof post','role:T'],['Proof post','role:T'],['Proof post','role:T'],['Proof post','role:T'],['Keyword post','kw'],['Story post','role:P']],
calH:'The four-week calendar',calW:'Week',calL:' — launch week'},
{id:'tiktok',name:'TikTok creator',unit:'views',lib:'Video library',scripts:'DM scripts',
about:'Follow a creator: the videos they post, the hook in the first three seconds, the comment word, the link in bio.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{T:'Tactical value',P:'Personal story',M:'Mindset / life',S:'Money story',E:'Engagement bait',C:'Comment CTA',L:'Lead magnet',O:'Offer / scarcity'},
chips:[['kw','Keyword CTA'],['role:O','Offer'],['m','Money'],['v>=1000000','1M+']],
cal:[['Proof video','role:T'],['Proof video','role:T'],['Proof video','role:T'],['Proof video','role:T'],['Proof video','role:T'],['Keyword video','kw'],['Story video','role:P']],
calH:'The four-week calendar',calW:'Week',calL:' — launch week'},
{id:'shopify',name:'Shopify store',unit:'price',lib:'Product library',scripts:'Supplier scripts',
about:'Follow a store: the products in its public feed, the price, the compare-at price, the sizes and the photos.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{S:'On sale',H:'Over $100',C:'Core'},
chips:[['kw','Tagged'],['role:S','On sale'],['m','Was price'],['v>=100','Over $100']],
cal:[['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['On-sale pick','role:S'],['Core pick','role:C']],
calH:'The four-week drop plan',calW:'Week',calL:' — drop week'},
{id:'alibaba',name:'Alibaba supplier',unit:'price',lib:'Product library',scripts:'Buyer scripts',
about:'Follow a supplier: the products it lists, the price, the minimum order and the years on the platform.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{L:'Low price',C:'Core',H:'High price'},
chips:[['kw','Tagged'],['role:H','High price'],['m','Price shown'],['v>=100','Over $100']],
cal:[['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Low-price pick','role:L'],['Core pick','role:C']],
calH:'The four-week order plan',calW:'Week',calL:' — order week'},
{id:'dropshipping',name:'Dropshipping store',unit:'price',lib:'Product library',scripts:'Supplier scripts',
about:'Follow a store: the products it sells, the ad captions, the price and the margin.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{S:'On sale',H:'Over $100',C:'Core'},
chips:[['kw','Tagged'],['role:S','On sale'],['m','Was price'],['v>=100','Over $100']],
cal:[['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['Hero product','role:H'],['On-sale pick','role:S'],['Core pick','role:C']],
calH:'The four-week ad plan',calW:'Week',calL:' — launch week'},
{id:'ebooks',name:'AI e-books',unit:'price',lib:'Book library',scripts:'Reader scripts',
about:'Follow a seller: the titles on the shelf, the price, the rating, the reviews and the resale rights.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{F:'Free',L:'Under $5',M:'$5 to $10',H:'Over $10'},
chips:[['kw','Keyword'],['v<5','Under $5'],['m','Price shown'],['v>=10','$10 and over']],
cal:[['Title to push','top'],['Title to push','top'],['Title to push','top'],['Title to push','top'],['Title to push','top'],['Under $5','role:L'],['Over $10','role:H']],
calH:'The four-week shelf plan',calW:'Week',calL:' — launch week'},
{id:'websites',name:'Website building',unit:'price',noun:'build',lib:'Build library',scripts:'Client scripts',
about:'Follow a builder: the sites they ship, the niche they serve, the page structure, the stack, the price and the retainer that follows the build.',
add:'No builder is collected yet. The pipeline adds one from a public portfolio: collect the project list and prices, interpret the build steps, commit the profile. Then every tab switches to that builder.',
roles:{E:'Entry build',C:'Core build',H:'High-ticket build'},
chips:[['kw','Niche'],['role:H','High-ticket'],['m','Project price'],['v>=5000','$5k+']],
cal:[['Case study','role:H'],['Case study','role:H'],['Case study','role:H'],['Case study','role:H'],['Case study','role:H'],['Entry build','role:E'],['Core build','role:C']],
calH:'The four-week build plan',calW:'Week',calL:' — pitch week'},
{id:'aiads',name:'AI-generated ads',unit:'views',noun:'ad',lib:'Ad library',scripts:'Client scripts',
about:'Follow an ad studio: the AI-made ads it ships, the hook in the first second, the product, the format, the iteration and the retainer.',
add:'No ad studio is collected yet. The pipeline adds one from a public ad portfolio: collect the ads and captions, interpret the ad steps, commit the profile. Then every tab switches to that studio.',
roles:{P:'Product ad',U:'UGC-style ad',A:'AI avatar ad',S:'Static ad'},
chips:[['kw','Hook'],['role:U','UGC'],['m','Offer'],['v>=1000000','1M+']],
cal:[['Ad breakdown','role:P'],['Ad breakdown','role:P'],['Ad breakdown','role:P'],['Ad breakdown','role:P'],['Ad breakdown','role:P'],['UGC-style ad','role:U'],['AI avatar ad','role:A']],
calH:'The four-week ad plan',calW:'Week',calL:' — test week'}
];


window.PROFILES=[
{id:'martinwang',cat:'instagram',name:'Martin Wang',handle:'@martinwang.mp4',src:'https://www.instagram.com/martinwang.mp4/reels/',date:'20 Aug 2025 to 13 Dec 2026',builtin:true,
checks:[['Hook in the first line',0.75],['Format named',0.6],['Personal story',0.5],['Tactical value',0.7],['Keyword CTA',0.9],['Lead magnet',0.8],['Paid offer',0.55],['Income / social proof',0.5],['DM / link CTA',0.85]]},
{id:'allbirds',cat:'shopify',name:'Allbirds',handle:'allbirds.com',src:'https://www.allbirds.com/products.json?limit=250',date:'22 Dec 2026',
h1:'The Allbirds Shelf',
deck:'327 products in one public feed — a $84 median, $8 to $160, half of them with a compare-at price. The eight steps the shelf runs on, and the nine checks a product passes.',
facts:[['327','products in the feed, checked 22 Dec 2026'],['$84','median price — $8 to $160'],['53%','carry a compare-at price (172 of 327)'],['100%','come in more than one size (326 of 327)']],
steps:[
['Sell one kind of thing.','268 of the 327 products are shoes (82%), 40 are apparel, 15 socks, 3 accessories and 1 gift card. The shelf has one centre, and it is named.','Do: put eight of every ten products in one type, and name the type in the menu.','Proof: the product types in the feed — Shoes 268, Apparel 40, Socks 15.'],
['Price around the median.','The middle product is $84 and the shelf runs from $8 to $160. 166 products sit at or under the median; 80 are over $100.','Do: build the core range around the $84 median and keep the top tier under a quarter of the shelf.','Proof: 80 of 327 are over $100; the entry product is $8.'],
['Half the shelf on sale, and say so.','172 of 327 products (53%) carry a compare-at price. The discount is on the product — “was $125, now $62” — not in a banner.','Do: put a compare-at price on one product in two, and show the old price beside the new.','Proof: 172 of 327 carry a compare-at price.'],
['Give every product its full size run.','326 of the 327 products carry more than one variant; a full run of sizes is the norm (Men’s Strider, Medium Grey). One-size products are the exception.','Do: build the full size run before the product goes live.','Proof: 326 of 327 have more than one variant.'],
['Write a description that sells.','194 of 327 (59%) carry 200 characters or more of description. The rest leave the buyer to guess.','Do: 200 characters at the least, with the material and the fit in the first line.','Proof: 194 of 327 at 200+ characters.'],
['Tag every product.','All 327 products carry tags, and every one a product type. Tags are how a collection and a search find the product.','Do: a type and three tags on every product before it is published.','Proof: 327 of 327 tagged.'],
['Show it from four sides.','304 of 327 products have four images or more; 325 have two or more. The photographs are the shelf.','Do: four photographs at the least — side, top, sole, on foot.','Proof: 304 of 327 with four or more photos.'],
['Refresh the shelf.','The newest product is dated 14 April 2026 and the oldest 20 January 2020; no product has been added in the last 90 days. A shelf that stops changing stops being visited.','Do: add a new drop at least once a month, and take the sale off when it ends.','Proof: newest product, 14 Apr 2026, from the feed.']
],
end:'The end state: every product on the shelf passes the nine checks — priced around the median, on sale with the old price shown, in its full size run, photographed, described and tagged.',
loop:[
['The product page','327 products','Every product scored on the nine checks: price, compare-at, sizes, photos, description, tags.'],
['The price ladder','$8 to $160','The median is $84; 80 products over $100; one at $8.'],
['The sale','53% on sale','172 of 327 show a compare-at price on the page.'],
['The size run','326 of 327','More than one variant; a full run of sizes is the norm.'],
['The photo and the words','304 · 194','Four photos or more on 304; a 200-character description on 194.']
],
loopNote:'The loop restarts: a product that passes the checks becomes a best-seller, and the best-seller tells you what to check next.',
chexNote:'What a product page does, read from the feed. A product’s score is the sum of the weights it earns, divided by 9. The weights are my judgement.',
checks:[
['Under $100',0.7,'The price on the product page.'],
['Compare-at price shown',0.8,'An old price beside the new one.'],
['More than one size',0.6,'Sizes or variants to pick from.'],
['Four or more photos',0.5,'The photographs on the page.'],
['Description of 200+ characters',0.55,'The words under the price.'],
['Tagged',0.5,'Tags on the product.'],
['A product type',0.45,'The type in the feed.'],
['At or under the $84 median',0.5,'Price against the shelf median.'],
['In stock online',0.45,'A variant available to buy.']
],
finds:[
['53%','Half the shelf carries a compare-at price — the sale is the engine of the store, not a banner.','172 of 327 products'],
['304 of 327','Four photos or more on 93% of the shelf. The photo set is the cheap lever.','Four or more photos'],
['0','No product has been added to the feed in 90 days; the newest is dated 14 April 2026.','Newest product, 14 Apr 2026'],
['$84','The median price: 166 of 327 sit at or under it, and 80 are over $100.','From $8 to $160']
],
roleNote:'Each product gets one role from the feed — on sale first, then the price tier. The median is the middle price for that role.',
inLede:'The prices the shelf asks — in the feed’s own words, each line linked to its product. These are prices on the page, checked 22 Dec 2026.',
claims:[
['14 Apr 2026','$111.50','Women’s Wool Runner Mizzles, Natural Black — was $125, now $111.50.','https://www.allbirds.com/products/womens-wool-runner-mizzles-natural-black-1'],
['22 Dec 2026','$84','The median price: 166 of the 327 products sit at or under it.','https://www.allbirds.com/products.json?limit=250'],
['22 Dec 2026','$8','The entry price — the lowest product on the shelf.','https://www.allbirds.com/products.json?limit=250'],
['22 Dec 2026','$160','The top price on the shelf.','https://www.allbirds.com/products.json?limit=250'],
['22 Dec 2026','53%','172 of 327 products carry a compare-at price.','https://www.allbirds.com/products.json?limit=250'],
['22 Dec 2026','326 of 327','Products come in more than one size.','https://www.allbirds.com/products.json?limit=250']
],
split:{h:'The price bands, line by line',note:'The 100 newest products in the feed, band by band.',bands:[50,100,125],tail:'Prices are the feed’s, checked 22 Dec 2026. Sales are not public.'},
libLede:'The 100 newest products, newest first. Every row carries its role, its score on the nine checks, its type, the price it asks and the on-sale line.',
calNote:'Built from the shelf: five hero products, one on-sale pick and one core pick every week. Week 4 is a drop week. Every slot links a product from the library to copy.',
calH:'The four-week drop plan',calW:'Week',calL:' — drop week',
scripts:{h:'Supplier scripts',note:'Three messages for a supplier — the first order, the sample ask and the reorder. Copy one and fill in the brackets.',cards:[
['The first order','Sent when a supplier answers a product question.','Hi — I’m looking at [product] in [size]. Is it in stock, what is the minimum order, and what is the price at 50 units? I’ll pay on the first order. Thanks!'],
['The sample ask','Sent once the price is agreed.','Thanks! Can I get one sample in [size] before the full order? I’ll cover the shipping and place the order as soon as it lands.'],
['The reorder','Sent when the first run sells out.','Hi — the first run sold out in [days]. I’d like to reorder [units] at [price]. Same address, same terms? Thanks!']
]},
meth:{what:'The product feed of allbirds.com — products.json, 250 at a time, 327 products in all, checked 22 Dec 2026. Prices are the variants’ first price; the compare-at price is the old price where one is set. Sales numbers are not public.',date:'Each product’s date is its created date in the feed. The newest is 14 April 2026.',links:[['Allbirds feed','https://www.allbirds.com/products.json?limit=250'],['Allbirds store','https://www.allbirds.com/']]},
rows:`2026-04-14|womens-wool-runner-mizzles-natural-black-1|111.5|S|am|Shoes|was $125, now $111.5
2026-02-13|womens-cruiser-canvas-sea-spray|60|S|e7|Shoes|was $75, now $60
2026-02-11|womens-allbirds-slide-terry-ochre-warm-white|30|S|dr|Shoes|was $60, now $30
2026-02-11|womens-allbirds-slide-terry|30|S|dr|Shoes|was $60, now $30
2026-02-04|mens-cruiser-buoy-yellow-natural-white-sole|96|S|a7|Shoes|was $120, now $96
2026-02-04|mens-cruiser-shadow-blue-natural-white-sole|105|H|a4|Shoes|
2026-01-27|mens-allbirds-slide-anthracite|30|S|e7|Shoes|was $55, now $30
2026-01-26|mens-allbirds-slide-verdant-green|30|S|e7|Shoes|was $55, now $30
2026-01-26|womens-allbirds-flip-flop-mid-yellow|50|C|dp|Shoes|
2026-01-26|mens-allbirds-slide|30|S|e7|Shoes|was $55, now $30
2026-01-26|mens-allbirds-flip-flop-natural-black|30|S|dr|Shoes|was $50, now $30
2026-01-26|mens-allbirds-flip-flop-mid-yellow|30|S|dr|Shoes|was $50, now $30
2026-01-26|womens-allbirds-flip-flop-natural-black|35|S|dr|Shoes|was $50, now $35
2026-01-26|mens-allbirds-slide-natural-black|30|S|e7|Shoes|was $55, now $30
2026-01-26|mens-allbirds-slide-mushroom|30|S|e7|Shoes|was $55, now $30
2026-01-26|womens-allbirds-slide-natural-black|30|S|e7|Shoes|was $55, now $30
2026-01-26|mens-allbirds-flip-flop|35|S|dr|Shoes|was $50, now $35
2026-01-26|womens-allbirds-flip-flop|35|S|dr|Shoes|was $50, now $35
2026-01-26|womens-allbirds-slide-mushroom|30|S|e7|Shoes|was $55, now $30
2026-01-26|womens-allbirds-flip-flop-anthracite|35|S|dr|Shoes|was $50, now $35
2026-01-26|mens-allbirds-flip-flop-anthracite|35|S|dr|Shoes|was $50, now $35
2026-01-16|womens-cruiser-jersey-true-navy-blizzard-sole|72|S|dr|Shoes|was $120, now $72
2026-01-16|womens-cruiser-jersey-weathered-white-blizzard-sole|72|S|dr|Shoes|was $120, now $72
2026-01-16|womens-cruiser-jersey-soft-eucalyptus-blizzard-sole|84|S|dr|Shoes|was $120, now $84
2026-01-15|mens-cruiser-jersey-weathered-white-blizzard-sole|96|S|a7|Shoes|was $120, now $96
2026-01-15|mens-cruiser-jersey-true-navy-blizzard-sole|96|S|a7|Shoes|was $120, now $96
2026-01-15|mens-cruiser-jersey-soft-eucalyptus-blizzard-sole|84|S|dr|Shoes|was $120, now $84
2026-01-05|mens-tree-runner-nz-shadow-blue-natural-white-sole|120|H|ak|Shoes|
2026-01-05|womens-tree-runner-nz-shadow-blue-natural-white-sole|120|H|ak|Shoes|
2026-01-05|mens-tree-runner-nz-buoy-yellow-natural-white-sole|120|H|ak|Shoes|
2026-01-05|womens-tree-runner-nz-buoy-yellow-natural-white-sole|120|H|ak|Shoes|
2026-01-05|womens-cruiser-terralux-light-grey|54|S|dr|Shoes|was $135, now $54
2026-01-05|womens-tree-runner-nz-burlwood|100|C|ak|Shoes|
2025-12-17|mens-runner-nz-terralux-toasted-coconut|108|S|am|Shoes|was $135, now $108
2025-12-17|mens-runner-nz-terralux|108|S|am|Shoes|was $135, now $108
2025-12-16|mens-varsity-terralux-light-grey|101.5|S|am|Shoes|was $145, now $101.5
2025-12-16|mens-varsity-terralux-toasted-coconut|101.5|S|am|Shoes|was $145, now $101.5
2025-12-16|mens-varsity-terralux|116|S|am|Shoes|was $145, now $116
2025-12-12|womens-cruiser-coastal-light-anthracite-medium-gum-sole|145|H|a4|Shoes|
2025-12-12|womens-cruiser-coastal-true-navy-blizzard-sole|145|H|a4|Shoes|
2025-12-12|womens-cruiser-coastal-brick-blizzard-sole|145|H|a4|Shoes|
2025-12-12|mens-cruiser-coastal-natural-white-medium-gum-sole|145|H|a4|Shoes|
2025-12-12|mens-cruiser-coastal-true-navy-blizzard-sole|145|H|a4|Shoes|
2025-12-12|mens-cruiser-coastal-light-anthracite-medium-gum-sole|145|H|a4|Shoes|
2025-12-12|womens-cruiser-coastal-natural-white-medium-gum-sole|145|H|a4|Shoes|
2025-12-12|mens-cruiser-coastal-brick-blizzard-sole|145|H|a4|Shoes|
2025-12-12|mens-varsity-cruiser-natural-black|115|H|ak|Shoes|
2025-12-12|mens-varsity-cruiser-mushroom|115|H|ak|Shoes|
2025-12-04|mens-canvas-runner-nz|80|S|dr|Shoes|was $100, now $80
2025-12-04|womens-canvas-runner-nz|100|C|a4|Shoes|
2025-12-04|womens-runner-nz-jersey-light-grey-verdant-green|77|S|dr|Shoes|was $110, now $77
2025-12-04|mens-runner-nz-jersey-light-grey-verdant-green|77|S|dr|Shoes|was $110, now $77
2025-12-04|mens-runner-nz-jersey|88|S|a7|Shoes|was $110, now $88
2025-12-04|womens-runner-nz-jersey|77|S|dr|Shoes|was $110, now $77
2025-12-04|womens-runner-nz-jersey-light-grey-anthracite|88|S|a7|Shoes|was $110, now $88
2025-12-03|mens-canvas-cruiser-deep-navy-stripes|52.5|S|e7|Shoes|was $75, now $52.5
2025-12-03|mens-cruiser-jersey|92|S|a7|Shoes|was $115, now $92
2025-12-03|womens-cruiser-jersey-light-grey-anthracite|80.5|S|dr|Shoes|was $115, now $80.5
2025-12-03|mens-cruiser-slip-on-canvas-deep-navy-stripes|75|C|e5|Shoes|
2025-12-03|womens-cruiser-slip-on-canvas-deep-navy-stripes|75|C|e5|Shoes|
2025-11-20|womens-varsity-jersey|91|S|a7|Shoes|was $130, now $91
2025-11-20|mens-varsity-jersey|104|S|a6|Shoes|was $130, now $104
2025-11-20|mens-varsity-jersey-light-grey-syrah|91|S|a7|Shoes|was $130, now $91
2025-11-20|womens-varsity-jersey-light-grey-parchment|91|S|a7|Shoes|was $130, now $91
2025-11-06|allbirds-laces-blizzard-round|8|C|dh|Accessories|
2025-10-29|mens-cruiser-terry|69|S|dr|Shoes|was $115, now $69
2025-10-29|womens-cruiser-slip-on-terry-ochre-warm-white|77|S|dr|Shoes|was $110, now $77
2025-10-29|womens-cruiser-terry-ochre|80.5|S|dr|Shoes|was $115, now $80.5
2025-10-29|womens-cruiser-slip-on-terry|77|S|dr|Shoes|was $110, now $77
2025-10-29|mens-cruiser-terry-ochre|80.5|S|dr|Shoes|was $115, now $80.5
2025-10-29|womens-cruiser-terry|80.5|S|dr|Shoes|was $115, now $80.5
2025-10-29|mens-trail-runners-parchment-seagrass|145|H|a4|Shoes|
2025-10-29|mens-cruiser-slip-on-terry|44|S|dr|Shoes|was $110, now $44
2025-10-29|womens-trail-runners-parchment-seagrass|145|H|a4|Shoes|
2025-10-29|mens-cruiser-slip-on-terry-ochre-warm-white|77|S|dr|Shoes|was $110, now $77
2025-10-29|womens-tree-glider-burlwood|98|S|a7|Shoes|was $140, now $98
2025-10-29|womens-breezer-mary-jane-dusty-pink|92|S|an|Shoes|was $115, now $92
2025-10-29|womens-breezer-terry-mushroom-warm-white|80.5|S|dr|Shoes|was $115, now $80.5
2025-10-29|womens-breezer-terry|80.5|S|dr|Shoes|was $115, now $80.5
2025-10-14|womens-breezer-point-burlwood|87.5|S|an|Shoes|was $125, now $87.5
2025-10-13|womens-featherbed-insole-cruiser|20|C|dp|Accessories|
2025-10-13|womens-cruiser-canvas-dusty-pink|30|S|e7|Shoes|was $75, now $30
2025-09-30|anytime-ankle-sock-natural-grey-heather|16|C|dh|Socks|
2025-09-30|womens-cruiser-canvas-mushroom|75|C|e5|Shoes|
2025-09-30|mens-cruiser-canvas-mushroom|75|C|e5|Shoes|
2025-09-12|mens-cruiser-natural-white-taupe-blush|73.5|S|dr|Shoes|was $105, now $73.5
2025-08-30|mens-cruiser-canvas-slip-on-sea-spray-natural-white-sole|77|S|e7|Shoes|was $110, now $77
2025-08-30|womens-cruiser-washed-camel-washed-camel-sole|120|H|a4|Shoes|
2025-08-30|mens-cruiser-washed-camel-washed-camel-sole|105|H|a4|Shoes|
2025-08-30|womens-cruiser-canvas-slip-on-sea-spray-natural-white-sole|80|S|dr|Shoes|was $100, now $80
2025-08-29|womens-cruiser-canvas-natural-white-washed-camel-natural-white-sole|64|S|e7|Shoes|was $80, now $64
2025-08-29|mens-cruiser-canvas-natural-white-washed-camel-natural-white-sole|85|C|al|Shoes|
2025-08-29|mens-wool-cruiser-slip-on-shadow-blue-natural-white-sole|110|H|ak|Shoes|
2025-08-29|womens-wool-cruiser-waterproof|112|S|am|Shoes|was $140, now $112
2025-08-29|womens-cruiser-canvas-port|75|C|e5|Shoes|
2025-08-27|womens-wool-runner-nz-shadow-blue-natural-white-sole|120|H|ak|Shoes|
2025-08-27|mens-wool-runner-nz-shadow-blue-natural-white-sole|120|H|ak|Shoes|
2025-08-27|womens-tree-runner-nz-blizzard-soft-eucalyptus-blizzard-sole|96|S|an|Shoes|was $120, now $96
2025-08-27|mens-tree-runner-nz-blizzard-soft-eucalyptus-blizzard-sole|120|H|ak|Shoes|
2025-08-27|mens-tree-runner-nz-natural-white-washed-camel-natural-white-sole|120|H|ak|Shoes|`},

{id:'eagleputts',cat:'ebooks',name:'Eagle Putts',handle:'eagleputts.gumroad.com',src:'https://eagleputts.gumroad.com/',date:'22 Dec 2026',
h1:'The AI E-book Shelf',
deck:'119 digital products on one Gumroad shelf — 5.0 stars from 1,279 reviews, $3.50 to $19, half of them bundles. The eight steps a title follows, and the nine checks a book passes.',
facts:[['119','products on the shelf, checked 22 Dec 2026'],['5.0','stars from 1,279 verified reviews'],['$3.50+','entry price; $19+ the top title'],['32','titles listed here and scored']],
steps:[
['Name the format and the count.','29 of the 32 titles name a format — Canva, template, planner, journal, prompt — and 21 carry a count: 121, 1500+, 15,000+. The title does the selling.','Do: put the format and the count in the title before the promise.','Proof: 29 of 32 titles name a format.'],
['Price under $10.','30 of the 32 titles are $10 or under, and 19 are under $5; the shelf runs from $3.50 to $19.','Do: keep the entry title under $5, the core under $10, and only a pack over.','Proof: 30 of 32 at $10 or under.'],
['Get ten reviews.','19 of the 32 titles carry ten reviews or more; the top title has 33 published reviews (121 Editable Printables Mockup Bundle, $6.99).','Do: ask every buyer for a review; ten is the line.','Proof: 19 of 32 at ten reviews or more.'],
['Hold 4.8 stars.','28 of the 32 titles are rated 4.8 or higher; the profile carries 5.0 from 1,279 verified reviews.','Do: protect the rating — one weak title pulls a shelf down.','Proof: 28 of 32 at 4.8 or higher.'],
['Say the rights.','8 of the 32 titles name PLR, MRR or resale rights outright. Rights are the reason a buyer picks a title over a template.','Do: name the rights in the title or the first line.','Proof: 8 of 32 name PLR or resell rights.'],
['Bundle it.','19 of the 32 titles are a bundle, a pack or a collection — and the top-reviewed title is one.','Do: turn the best single title into a bundle of ten.','Proof: 19 of 32 are bundles or packs.'],
['Put AI in the title.','7 of the 32 titles name AI, ChatGPT or GPT; the $19 top title is a ChatGPT prompt pack of 15,000+.','Do: sell the outcome first and the tool second.','Proof: 7 of 32 name AI in the title.'],
['Price the big pack over $10.','Two of the 32 titles are over $10: a $12 course bundle and the $19 prompts pack. A pack can carry a price a single template cannot.','Do: reserve over-$10 pricing for a pack, never a single template.','Proof: two titles over $10, both packs.']
],
end:'The end state: every title on the shelf is rated, reviewed, named for its format and its count, priced under $10, and sells on its rights — a shelf, not a book.',
loop:[
['The shelf','119 products','The 32 titles scored on the nine checks: rating, reviews, price, format, rights.'],
['The title','29 of 32','The format and the count, before the promise.'],
['The price','$3.50 to $19','30 of 32 under $10; 19 under $5.'],
['The reviews','1,279','5.0 stars from 1,279 verified reviews; the top title has 33.'],
['The rights','8 of 32','PLR or resell rights named in the title.']
],
loopNote:'The loop restarts: a title that sells is copied into a bundle, and the bundle is the next title.',
chexNote:'What a title does, read from the shelf. A title’s score is the sum of the weights it earns, divided by 9. The weights are my judgement.',
checks:[
['Rated 4.8 or higher',0.75,'The stars on the title.'],
['Ten reviews or more',0.75,'The review count beside the stars.'],
['Priced $10 or under',0.7,'The price under the title.'],
['Under $5',0.6,'The entry price on the shelf.'],
['A format named',0.6,'Canva, PDF, template, planner, journal, prompt in the title.'],
['AI named',0.55,'AI, ChatGPT or GPT in the title.'],
['Resale rights named',0.6,'PLR, MRR or resell in the title.'],
['A bundle or a pack',0.5,'Bundle, pack or collection in the title.'],
['A number in the title',0.5,'121, 1500+, 15,000+ — the count on the shelf.']
],
finds:[
['29 of 32','Nine in ten titles name their format — Canva, template, planner, prompt — and 21 carry a count.','Format and count in the title'],
['30 of 32','All but two titles are $10 or under, and 19 are under $5. The shelf runs from $3.50 to $19.','Price under $10'],
['$19','Two titles carry a price over $10 and both are packs — the $19 15,000+ prompts pack and a $12 course bundle.','The big pack'],
['7 of 32','Only seven titles name AI, ChatGPT or GPT — the shelf sells the outcome, not the tool.','AI in the title']
],
roleNote:'Each title gets one role from its price: free, under $5, $5 to $10, or over $10. The median is the middle price for that role.',
inLede:'The prices the shelf asks — in the page’s own words, each line linked to its title. These are prices, ratings and counts from the page, checked 22 Dec 2026.',
claims:[
['22 Dec 2026','5.0','From 1,279 verified reviews across 119 products.','https://eagleputts.gumroad.com/'],
['22 Dec 2026','$3.50+','Christmas Photo Collage Templates Bundle — the entry price shown.','https://eagleputts.gumroad.com/l/ChristmasPhotoCollageTemplatesBundleSantaClausFamilyMemories'],
['22 Dec 2026','$19+','15,000+ ChatGPT Prompts Mega Pack — the top price shown.','https://eagleputts.gumroad.com/l/ChatGPTPromptsPackTheCompleteAIToolkitforEveryNiche'],
['22 Dec 2026','$7.99+','Ultimate AI Automation Bundle (PLR) — 5.0 from 4 reviews.','https://eagleputts.gumroad.com/l/UltimateAIAutomationBundle'],
['22 Dec 2026','$5+','200 AI ASMR Video Prompts Bundle (PLR) — 5.0 from 9 reviews.','https://eagleputts.gumroad.com/l/AIASMRVideoPromptsBundle'],
['22 Dec 2026','33 reviews','121 Editable Printables Mockup Bundle — 5.0 from 33 reviews, the most reviewed title listed.','https://eagleputts.gumroad.com/l/PrintablesMockupBundle']
],
split:{h:'The price bands, line by line',note:'The 32 titles listed on the shelf, band by band.',bands:[5,10,15],tail:'Prices are the shelf’s, checked 22 Dec 2026. Sales are not public.'},
libLede:'The 32 titles listed on the shelf, most reviewed first. Every row carries its role, its score on the nine checks, the keyword its title uses, and the price it asks.',
calNote:'Built from the shelf: five titles to push, one under $5 and one over $10 every week. Week 4 is a launch week. Every slot links a title from the library to copy.',
calH:'The four-week shelf plan',calW:'Week',calL:' — launch week',
scripts:{h:'Reader scripts',note:'Three messages for a reader — the free sample, the bundle offer and the review ask. Copy one and fill in the brackets.',cards:[
['The free sample','Sent when a reader asks what is inside.','Hey! Here’s a free sample of [title] — [link]. If it helps, the full set is [price] and it comes with [format]. Thanks!'],
['The bundle offer','Sent when a reader buys one title.','Thanks for picking up [title]! The bundle has [count] more titles like it for [price] — want me to send you the link?'],
['The review ask','Sent once the file has landed.','Hope [title] helps! If it did, would you leave a review on the page? It’s what gets a title seen. Thanks!']
]},
meth:{what:'The Gumroad profile page of eagleputts.gumroad.com — 34 product links on the first screen, 32 distinct titles, from a shelf of 119 products, checked 22 Dec 2026. Ratings and review counts are the page’s; prices are the “+” starting prices shown.',date:'The page shows no dates for its titles.',links:[['Eagle Putts shelf','https://eagleputts.gumroad.com/']]},
rows:`|PrintablesMockupBundle|6.99|M|bb|Canva|$6.99
|BabyMemoryJournalEditableCanvaTemplate|4.5|L|v|Canva|$4.50+
|GraduationPhotoFrameMockupBundleEditableCanvaTemplate|6|M|bb|Canva|$6+
|MomDadPhotoCollageCanvaTemplatesBundle|4.75|L|bj|Canva|$4.75+
|PrintableBookmarkFrameTemplateBundle|3.85|L|db|PLR|$3.85+
|SocialMediaCollagePhotoFrameBundle10CanvaEditableTemplateswithPLRRights|4.2|L|db|PLR|$4.20+
|GraduationPhotoCollageMockupBundleClassof2026EditableCanvaTemplate|4.9|L|bj|Canva|$4.90+
|WineBottleLabelWrapNeckTagCanvaEditableTemplateBundle|4.4|L|67|PLR|$4.40+
|MugWrapFrameSublimationBundleCanvaEditableTemplate|4.6|L|bj|Canva|$4.60+
|ModernCanvaWebsiteTemplate|7.99|M|44|Canva|$7.99+
|HealthBusinessInfographicTemplatesEditableinCanva|7.9|M|7r|Canva|$7.90+
|EtsyListingMockups|4.9|L|7z|Canva|$4.90
|ProfessionalLightroomPresetsBundle|7.99|M|at||$7.99+
|DigitalProductIdeastoCreateusingJustCanva|6.5|M|7o|Canva|$6.50+
|KidsActivityBookEditablePrintablesMockupBundle|4.5|L|4f|Canva|$4.50+
|WallClockPictureCanvaFrameTemplate|4.3|L|v|Canva|$4.30+
|ChristmasPhotoCollageTemplatesBundleSantaClausFamilyMemories|3.5|L|4f|Canva|$3.50+
|DigitalProductBlueprintGuidePLR|4.9|L|2l|PLR|$4.90+
|OverthinkingWorksheets|5|M|l|Canva|$5+
|mokbpb|4.9|L|2n|PLR|$4.90+
|AnxietyDepressionJournalPlanner|4.5|L|7z||$4.50+
|2026CalendarPlannerCanvaTemplates|4.5|L|7z|Canva|$4.50+
|DigitalProductIdeasStartEarningPassiveIncome|4.99|L|7j||$4.99+
|GroceryListTemplateBundle|4|L|bh|Canva|$4+
|DigitalTeacherPlannerCanvaTemplate|3.99|L|v|Canva|$3.99+
|AiViralVideoCinematicpromptsbundle|7.99|M|c4|AI|$7.99+
|UltimateAIAutomationBundle|7.99|M|6d|PLR|$7.99+
|AiImageGeneratorPrompts|4.99|L|8t|AI|$4.99+
|ChatGPTPromptsPackTheCompleteAIToolkitforEveryNiche|19|H|c1|AI|$19+
|AIASMRVideoPromptsBundle|5|M|dx|PLR|$5+
|460ChatGPTPromptsforDigitalProductCreationMarketing|7.99|M|c4|AI|$7.99+
|DigitalMarketingCourseBundle12MiniCourses450ChatGPTPrompts|12|H|dt|PLR|$12+`}
];
