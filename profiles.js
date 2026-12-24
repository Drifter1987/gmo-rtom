window.CATEGORIES=[
{id:'instagram',name:'Instagram creator',unit:'views',lib:'Reel library',scripts:'DM scripts',
about:'Follow a creator: the reels they post, the word they ask for in the comments, the free asset in the DMs, the list and the launch.',
add:'Profiles are collected here and added through the pipeline: collect, interpret, commit.',
roles:{T:'Tactical value',P:'Personal story',M:'Mindset / life',S:'Money story',E:'Engagement bait',C:'Keyword CTA',L:'Lead magnet',O:'Offer / scarcity'},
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
|DigitalMarketingCourseBundle12MiniCourses450ChatGPTPrompts|12|H|dt|PLR|$12+`},

{id:'wolfofbey',cat:'instagram',name:'Jad Al Fakhani',handle:'@wolfofbey',src:'https://www.instagram.com/wolfofbey/reels/',date:'7 Jun 2026 to 22 Dec 2026',
h1:'The Ecom Engine',
deck:'A Lebanese e-commerce operator turned educator: 341 reels in six months, 9.8M views, 331K followers — and a funnel that turns product-source videos into DMs, a free training, and applications to a high-ticket program. The eight steps the machine runs on.',
facts:[['341','reels in the sample, 7 Jun to 22 Dec 2026'],['9.8M','views across them; median 17,400'],['331K','followers; 10,100+ students claimed in the bio'],['52','reels ask for a keyword across all 341; 27 are offer posts']],
steps:[
['Build a business before you teach one.','Jad started as a media buyer, then founded Beycom LLC — an e-commerce accelerator that launches, acquires and invests in stores — and Whiteberry Media, a content agency. Forbes Middle East listed him at 27, in Commerce & Finance, with 3,150 launched businesses and a Shopify ambassador partnership. The course is the third business, not the first.','Do: build or operate something real first. Sell the system only after it has produced a result you can name.','Proof: Forbes Middle East 30 Under 30 2024, #18; Beycom and Whiteberry Media in the listing.'],
['Make sourcing the hook.','The strongest product reels do not start with a lesson; they start with a price gap. “$60 on the shelf, $6 from the source.” “This $8.50 product is selling for $300 on Shopify — a 3,429% markup.” “A $600 AI hairdryer — you can buy from China for $32.” The product is the proof, and the source is the secret.','Do: show the shelf price and the source price in the first line. One product per reel.','Proof: CANTON is asked for in 13 reels; 16 supplier-list reels carry a keyword.'],
['Give the list away by DM.','“DM me CANTON for the suppliers list.” “Comment EYE PATCH for the suppliers list.” “DM me START if you are ready.” Fifty-two reels ask for a keyword, and the words split into two jobs: CANTON, PRODUCT, CARS and EYE pull a free asset; START, ENGINE, ECOM, FREELANCER and BUSINESS open a sales conversation.','Do: one word per asset. Deliver the free list in the DM, then make the next step a conversation.','Proof: 52 keyword reels — CANTON 13, START 11, ENGINE 4, ECOM 3.'],
['Show students, not just yourself.','“Students who crossed $100K, $500K, and $1,000,000.” “Huge shoutout to these 3 students.” “From a chemistry teacher to a $1,000,000+ eCom owner in Lebanon.” The proof is other people’s results, posted as a regular series. The caption names the milestone and the person.','Do: post one student result a week, with the number and the starting point. Ask before you post.','Proof: 64 reels carry a result or proof signal; 27 are offer or programme reels.'],
['Sell a programme, not a course.','The paid product is the Wolfofbey eCommerce Engine — a mentorship with weekly calls, a Discord, 60+ blueprints and a 6-Figure Membership. The site calls it an ecosystem, not a course. The price is not published; a 2025 review reports $3,000, and the application is a call.','Do: sell the implementation and the room, not the videos. Put the price behind an application.','Proof: the Engine page, 22 Dec 2026; reported $3,000 in a 2025 review.'],
['Make authority do the selling.','Forbes 30 Under 30, university talks, podcast appearances, a stage event at Seaside Arena, a Canton Fair trip and a second China trip for 2027. The authority posts are the top of the funnel: the two event reels alone reached 365K and 263K views.','Do: collect third-party proof — a list, a stage, a university, a partner — and post it as content.','Proof: 23 authority or event reels; the two event reels at 365K and 263K.'],
['Add the next offer before the first one fades.','The shelf now holds Engine (global), Engine Arabia (GCC and COD), Digital Empire 2.0 (B2B agency), a China sourcing trip, event tickets, and partner offers (Shopify for $1/month, Areeba, MyMonty, FxPro). Each one is a different buyer at a different budget.','Do: add one adjacent offer a year — a region, a format or a service — and keep the core programme as the anchor.','Proof: the official links page, 22 Dec 2026.'],
['Publish the loss, not only the win.','The origin story is public: losing everything at 18, almost $1M of family debt, and later losing $850,000 in crypto. The losses make the income claims believable and give the feed its most-shared personal posts.','Do: tell the loss with the number and the lesson. Never let the highlight reel be the whole story.','Proof: the Titans podcast caption, 15 Sep 2026; “Losing everything was a canon event in my story,” 2 Dec 2026.']
],
end:'The end state: the free feed sells the sourcing dream, the DM collects the lead, the free training warms it, the application sells the Engine, and the student results feed the next reel. The course is not the business — it is the monetisation layer on top of the businesses.',
loop:[
['The product gap','$6 → $60','Show the source price against the shelf price.'],
['The keyword','52 reels','One word per asset: CANTON, START, ENGINE.'],
['The DM','16 list reels','Deliver the supplier list; open the conversation.'],
['The programme','27 offer reels','Engine, Arabia, Digital Empire, China trip.'],
['The proof','64 reels','Student milestones and income claims.']
],
loopNote:'The loop restarts: every student result becomes a reel, every reel fills the DMs, and the DMs fill the next Engine cohort.',
chexNote:'What a reel does, read from its caption. A reel’s score is the sum of the weights it earns, divided by 9. The weights are my judgement, not Instagram data. The counts in this table cover the 100 newest reels in the library; the findings below count all 341.',
checks:[
['Hook in the first line',0.7,'A question, a price gap, a POV, or a bold claim in the first 110 characters.'],
['A price or a markup',0.75,'A dollar figure, a percentage, or “source vs shelf”.'],
['Tactical value',0.7,'How-to, steps, a framework, a mistake, product research, ads, branding.'],
['Proof of a result',0.65,'A student, a client, a milestone, a revenue figure.'],
['Keyword DM CTA',0.85,'DM me WORD, Comment WORD, Send me WORD.'],
['Free lead magnet',0.8,'Suppliers list, free training, ebook, guide, checklist, blueprint.'],
['Paid programme',0.6,'Engine, academy, mentorship, apply, enroll, course, seats.'],
['Urgency',0.5,'Now, today, limited, closing, deadline, only.'],
['Authority or event',0.55,'Forbes, 30 Under 30, stage, arena, university, podcast, Canton Fair.']
],
finds:[
['49%','168 of the 341 reels are Mindset / life — the default when a caption carries no keyword, price or tactic. The feed is a personality feed with a funnel inside it.','168 of 341 reels'],
['52','Fifty-two reels ask for a keyword. The biggest word is CANTON (13), then START (11), ENGINE (4), ECOM (3).','Keyword reels'],
['27','Twenty-seven reels are offer or programme posts, and 26 are lead magnets — about one offer or list reel for every five free ones.','Offer and lead-magnet reels, all 341'],
['365K','The two event reels for “The Change Starts Now” are the largest in the sample — 365K and 263K views. The stage is the content.','Two event reels, Nov 2026'],
['$3,000','The Engine price is not published. A 2025 review reports $3,000 one-time and calls the training structured but the sales page urgency-heavy. Public Reddit threads are hostile; none of the income claims are audited.','Reported price, 2025 review']
],
roleNote:'Each reel gets one role from its caption: programme offer first, then lead magnet, then keyword CTA, money story, personal story, tactical value, engagement bait, and Mindset / life as the default. The role mix covers the 100 newest reels in the library; the findings cover all 341.',
inLede:'What the captions say the business has paid — in the channel’s own words, each line linked to its reel. These are claims from the captions and the podcast, not audited accounts.',
claims:[
['15 Sep 2026','$150k / month','“reaching $150,000/month in net profit” — the Titans podcast caption; also “losing $850,000 in crypto”.','https://www.instagram.com/reel/DdUUiqZoX4r/'],
['15 Nov 2026','$100,000','“The info in this notebook has made over $100,000 this year alone.”','https://www.instagram.com/reel/Dfwu0BETgTL/'],
['9 Nov 2026','$5,000','“This is the one story I’ll never get tired of. How I made my first $5,000.”','https://www.instagram.com/reel/DfhO9Paog6N/'],
['26 Jul 2026','$100K–$1M','“students who crossed $100K, $500K, and $1,000,000” — the 6-figure Engine meeting.','https://www.instagram.com/reel/DbQu6EkoWtZ/'],
['30 Jul 2026','$1,000,000+','“From a chemistry teacher to a $1,000,000+ eCom owner in Lebanon.”','https://www.instagram.com/reel/Dbav1fcgHCv/'],
['28 Jul 2026','$1,000,000','“Almost at $1,000,000 in under 2 years. He left the UK to come build this empire.”','https://www.instagram.com/reel/DbVz9JZAS4p/'],
['24 Nov 2026','Highest month','“This is my highest paid month from eCom in Lebanon” — no figure given.','https://www.instagram.com/reel/DgH9X22khXh/'],
['19 Nov 2026','$20 / ticket','“Tickets from $20” for The Change Starts Now, Seaside Arena, 16 Dec.','https://www.instagram.com/reel/Df7aUdRoP-b/']
],
libLede:'The 100 newest of the 341 reels, newest first. Every row carries its role, its score on the nine checks, the keyword it asks for, any money line, and a link to the reel.',
calNote:'Built from the feed: five proof reels, one keyword reel and one personal story every week. Week 4 is a pitch week. Every slot links a reel from the library to copy.',
calH:'The four-week content plan',calW:'Week',calL:' — pitch week',
scripts:{h:'DM scripts',note:'Three messages for the funnel — the supplier list, the Engine conversation and the application close. Copy one and fill in the brackets.',cards:[
['The supplier list','Sent when someone comments or DMs CANTON.','Hey! Here’s the suppliers list I promised — [link]. It has the products from the video, the source prices and the MOQ. Pick one, test it, and tell me how it goes.'],
['The Engine conversation','Sent after the free list or the free training.','Quick question — are you trying to start a store or scale one you already have? If you’re serious, I can send you the free training and then we can look at whether the Engine is a fit.'],
['The application close','Sent when the call is booked or the doors are closing.','Doors to the Engine close [date]. If you want the system, the weekly calls and the supplier network, apply today — [link]. If it’s not a fit, the call will tell you that too.']
]},
meth:{what:'The public reels tab of instagram.com/wolfofbey, 341 reels from 7 June to 22 December 2026. Views are the tile counts; captions came from Instagram’s public embed page for each reel. The profile bio, followers and link were read from the profile header. Business history: Forbes Middle East 30 Under 30 2024 (#18), the Wolfofbey and Engine sites, and a 2025 third-party review. The price is not published; the review reports $3,000. Reviews are divided: the 2025 review calls the training structured but the marketing urgency-heavy; public Reddit threads are hostile and some call it a scam, which this page does not verify.',date:'Each reel’s date is decoded from its shortcode. The 100 newest are in the library; the facts and findings cover all 341, while the check and role tables cover the 100 in the library.',links:[['Instagram profile','https://www.instagram.com/wolfofbey/'],['Reels tab','https://www.instagram.com/wolfofbey/reels/'],['Official links','https://wolfofbey.com/links'],['Wolfofbey site','https://wolfofbey.com/'],['Engine page','https://engine.wolfofbey.com/'],['Forbes 30 Under 30 2024','https://www.forbesmiddleeast.com/lists/30-under-30-2024/mohamad-jad-el-fakhani/'],['2025 review','https://launchpadreviews.bearblog.dev/wolf-of-bey-review/']]},rows:`2026-12-22|DhQHHolz0M4|6429|C|p|PROFIT|
2026-12-21|DhN2_aCCuLI|9706|L|12||90%
2026-12-20|DhLf8u4jgxU|6852|M|0||
2026-12-20|DhLEis8DS5R|10300|C|49|FREELANCER|
2026-12-19|DhIt477zCE0|14400|M|0||
2026-12-19|DhIR9DLmbRx|7475|E|1||
2026-12-18|DhF_OFCv2OE|10400|M|ao||
2026-12-18|DhFWu2zoZoQ|21400|M|0||
2026-12-17|DhDWtWECbWF|11200|T|4||
2026-12-16|DhAjkgujRK1|18200|C|l|START|
2026-12-15|Dg-oCRaov4p|6721|M|0||
2026-12-15|Dg9xHO-ETnb|12000|E|1||
2026-12-14|Dg7jzBOIQ0_|15500|M|0||
2026-12-13|Dg48FtrD6ag|16700|C|h|START|
2026-12-12|Dg2r5tZiaAL|26700|M|0||
2026-12-12|Dg2QdS2Dkef|27000|M|2||
2026-12-11|Dg0HF8-CNaL|12900|C|41|START|
2026-12-11|DgzrqRdFJd6|10700|M|0||
2026-12-10|DgxGzHvHG0Y|13700|M|1||
2026-12-09|DgvLFRzzKms|9777|M|ao||
2026-12-09|DguovhJzVxu|16000|C|49|START|
2026-12-08|DgstLP7IKtT|12700|P|7c||
2026-12-08|DgslZIBIKDq|9044|M|0||
2026-12-08|DgrvffPD3KU|14000|L|80||
2026-12-07|Dgpz89Age17|24100|M|0||
2026-12-07|DgpoYvSq0Qk|22700|E|3l||
2026-12-07|DgpYYg0HSUQ|42600|T|3o||
2026-12-06|DgnHDafgJIc|24200|M|0||
2026-12-05|Dgk4A_5CszV|15200|M|1||
2026-12-05|DgkVRTJErI4|33600|M|1||
2026-12-04|Dgh3v1Ckpxm|13200|P|1||
2026-12-03|Dgf35P9ie1F|9553|M|0||
2026-12-03|DgfL_Ugz1R1|12600|T|4||
2026-12-02|Dgc761sG4Bn|11100|P|78||
2026-12-02|DgcnSTiDCKO|30200|M|0||
2026-12-02|Dgb6U8_MFbw|17500|O|5c||
2026-12-01|DgaChTRGt5p|14400|O|2g|ENGINE|
2026-11-30|DgXfcCjjTX_|22000|T|5||
2026-11-29|DgVbJTBtzSX|216000|M|0||
2026-11-29|DgVUU5kTpy9|48900|T|5||
2026-11-29|DgU9xvvI3Iu|22900|M|0||
2026-11-28|DgSs0beMbWk|50600|M|0||
2026-11-28|DgST-cNTeK7|16000|M|0||
2026-11-28|DgSVFmVoauI|16600|E|8x||
2026-11-27|DgQKkMStV-j|195000|M|0||
2026-11-27|DgPawvPkcUR|22400|L|cf|CANTON|$40
2026-11-26|DgN0Arzo4gs|39000|P|3k||
2026-11-26|DgNfHFQnE9g|15100|M|0||
2026-11-26|DgNDgXnzxaz|11100|C|l|ECOM|
2026-11-25|DgK43cAIFlw|30300|O|dj||20%
2026-11-25|DgJ5z5HIt_y|121000|S|f||$10,000,
2026-11-24|DgIVn8ikjyk|13400|L|1r|CANTON|$6.53.
2026-11-24|DgH9X22khXh|139000|T|5||
2026-11-23|DgFVUnjEtPn|32500|L|8r|CANTON|$100
2026-11-22|DgDP7cikSnm|12600|M|0||
2026-11-22|DgCioFwzXJt|13700|C|40|START|
2026-11-21|DgAZY9ElITH|23500|L|1q|CANTON|$30
2026-11-21|DgALuWjoTJb|11100|M|0||
2026-11-20|Df-CW8kj5ww|34400|L|1r|CANTON|$0.88.
2026-11-19|Df7aUdRoP-b|263000|O|cq||$20,
2026-11-18|Df44xG-GejI|130000|L|1d|CANTON|
2026-11-18|Df4kBDHzeSZ|11700|C|g|FREELANCER|
2026-11-17|Df2T_cNGmgk|20100|S|9||
2026-11-17|Df18a8_Ii2a|20000|L|dg||
2026-11-17|Df1q6zrjdsi|12900|M|3k||
2026-11-16|DfzvNRrAdCU|9596|M|0||
2026-11-16|DfzhbDcDDlv|30000|M|5||
2026-11-15|DfxYLbQEoHd|27800|S|e||$15
2026-11-15|DfxDfu4gIT1|11800|M|1||
2026-11-15|Dfwu0BETgTL|25400|O|2i|ENGINE|$100,000
2026-11-14|DfulmiGgiW_|48100|L|1q|CANTON|$60
2026-11-14|DfuX8Erku97|12500|O|24||
2026-11-13|DfsOh-GCS-z|14800|O|5f||90%
2026-11-13|Dfr57JeieJg|26300|L|1r|CANTON|$5,000.
2026-11-13|DfrsEzoTm-V|34900|E|1||
2026-11-12|DfpptLYAtgg|12000|M|1||
2026-11-12|Dfpb-8eD2ua|29800|L|1r|CANTON|$3.70
2026-11-11|Dfm3QY-iQ4n|44500|L|8q|CANTON|$600
2026-11-11|DfmbmfETEJc|19800|L|w||
2026-11-10|DfkgOZEjxxt|27900|L|1m|CANTON|$4
2026-11-10|DfkLkAkDUct|12400|M|0||
2026-11-09|Dfh7WEsDgbw|83800|L|1q|EYE|$1.20
2026-11-09|Dfhtf24t9VI|365000|O|cq||$20
2026-11-09|DfhO9Paog6N|24500|S|f||$5,000.
2026-11-08|DffWistHyJf|17700|T|4||
2026-11-08|Dfe7GFTDV6H|21700|L|1r|PRODUCT|$8.50
2026-11-07|Dfcx2LdkY9T|26200|M|3k||
2026-11-07|DfcdKLDkTll|13600|M|0||
2026-11-07|Dfb8Y7lgO52|54100|M|1||
2026-11-06|DfZ_F3BTzLS|198000|E|1||
2026-11-06|DfZhw_kjnMu|53400|L|1n|CANTON|$1.50.
2026-11-05|DfXMx59COHp|20400|L|v|CARS|$6
2026-11-04|DfU1tdXjRpo|182000|T|6||900%
2026-11-04|DfUM3SSCk3L|36700|S|3||
2026-11-03|DfStymRIrz_|44300|L|1m|CANTON|91%
2026-11-03|DfSQuO8iBDm|12000|M|3k||
2026-11-03|DfR8G5czaOZ|23300|O|28|ALEX|
2026-11-02|DfQHRgrIit6|112000|T|4||
2026-11-02|DfO2KxVIdOu|31200|M|0||
2026-11-01|DfMnO-roJmV|27100|M|75||`},

{id:'dentiflow',cat:'instagram',name:'Dentiflow',handle:'@dentiflow',src:'https://www.instagram.com/dentiflow/reels/',date:'10 Sep 2017 to 22 Dec 2026',
h1:'The Dental Software Funnel',
deck:'A Beirut dental-software company ten years into the same product: 78 reels, 117k views, 1,992 followers — and a funnel of named dentists, one-screen demos, a 7-day free trial and a $49-a-month plan. The eight steps the clinic machine runs on.',
facts:[['78','reels in the sample, 10 Sep 2017 to 22 Dec 2026; 71 of them since 4 Nov 2024'],['117,639','views on the 77 reels that show a count; median 1,290, the largest 4,692'],['1,992','followers; 398 posts on the profile and 1,585 accounts followed'],['$49','a month, billed annually, for the Starting plan — 7 days free in the bio']],
steps:[
['Lead with the paperwork, not the software.','Dentiflow was founded in 2015 to take the paper off the dentist’s desk — “no dentist should suffer from extensive paperwork,” says the Our Story page. The strongest opening testimonial starts in the same place: “After 15 years with paper records, Dr. Fares Akl found the perfect digital partner.” The mess is the hook; the software is the answer.','Do: open every pitch with the clinic’s own mess — the files, the drawers, the missed calls — before naming Dentiflow.','Proof: Our Story, founded 2015; Dr. Fares Akl reel, 4 Nov 2024, 2,487 views.'],
['Put a named dentist on camera for every claim.','37 of the 78 reels are a testimonial, and the caption names the doctor and usually the clinic: Dr. Maya Zeytoun, Dr. Karl Karam, Dr. Gina Khazaal and Dr. Ryan Assaf, Dr. Jana Daou, Dr. Rachaya Zbek, Dr. Mazelassi, Dr. Daniel Kahale, Dr. Pascal Nabhan, Dr. Julien Zeidan and Maria Zei. The two largest testimonials name Dr. Maya Zeytoun (4,553) and Mariana Karam (4,084).','Do: one named dentist a week, filmed in their clinic, saying what changed in their own words.','Proof: 37 testimonial reels of 78; the two largest at 4,553 and 4,084 views.'],
['Demo one workflow in under a minute.','The feature reels that travel show a screen and a clock: a full patient journey — appointment, invoice, billing — in under 50 seconds (2,805 views), the mobile app away from the clinic, online booking at midnight, the WhatsApp thread, the patient portal. The plain announcements (“Introducing Patient Portal in Dentiflow”) do not.','Do: one workflow, on screen, under a minute; skip the release notes.','Proof: reel DT0PHkDCFWD, 22 Jan 2026, 2,805 views; 19 feature reels, median 355.'],
['Give the whole team the camera, not only the dentist.','The dental assistant gets her own reels: Rim at Dr. Maryam Nassar’s clinic, a search across the patient file from the assistant’s desk, the office-life posts. “The real secret behind Dentiflow isn’t the software, it’s the team working behind the scenes” (1,744 views). The buyer is a clinic team; the feed shows the team.','Do: film the assistant, the receptionist and the support desk — a clinic is a team sale.','Proof: assistant reels, Sep 2026; team reel DSK-OwGCK2U, 1,744 views.'],
['Make the free trial the only ask.','The bio says it plainly: “Get Dentiflow FREE for 7-days, no credit card needed!” Every CTA points to the same two doors — the link in bio and WhatsApp. “Book a free demo through the link in bio, or send us ‘WhatsApp’ in a DM” (215 views); “Start your free trial today! Link in our bio”; the phone number +961 76 323 606 in six captions.','Do: one ask on every reel — the 7-day trial in bio, the demo on WhatsApp; never two offers.','Proof: bio, 22 Dec 2026; 28 reels carry a CTA, 10 mention the trial or a demo.'],
['Price per user and per room, and bill the year.','The Starting plan is $49 a month billed annually for one user and one room, with unlimited records and storage; seats are $9 a user a month and rooms $13, SMS packs $100 for 1,000 a year or $300 for 5,000, data migration ($800) and training ($500) are listed as free. Premium is “coming soon” and corporations go to sales. The entry price stays low; the growth is in the seats and the rooms.','Do: a low entry plan with one seat, then charge for every extra user, room and SMS pack.','Proof: dentiflow.com/plans, 22 Dec 2026.'],
['Show up where dentists meet.','BIDM, the Beirut International Dental Meeting at the Seaside waterfront: a booth in 2023 and again in 2025, a demo, a plan and a prize draw (2,487 and 782 views). The Christmas Challenge of December 2025 gave five clinics prizes with five dental suppliers as sponsors. The Arabic reel for dentists in Jordan and the “Akwaaba” reel for Dr. Christina Aguilera show a clinic base beyond Lebanon.','Do: one conference a year and one giveaway with the suppliers the clinics already buy from.','Proof: BIDM reels, 2,487 and 782 views; Christmas Challenge winners, 2,181 views; Jordan reel, 10 Jun 2026.'],
['Keep the promise for a decade, then say it.','Dentiflow was founded in 2015 and is still built and maintained by Tomorrow Services (2015–present; HQ Dubai; 1–10 staff), with a pre-seed from Speed Accelerator listed on Crunchbase. The captions wear the tenure: “After almost 10 years with Dentiflow”, “Since 2018”, “4 years later”, “Ten years in…”. A clinic that stays ten years is the proof no video can buy.','Do: date every testimonial — years on the software is the moat — and make the anniversary the backdrop of the offer.','Proof: ten-year reel, 22 Dec 2026; Dr. Karl Karam “almost 10 years”, 7 Dec 2026; Tomorrow case study; Crunchbase.']
],
end:'The end state: every reel names a dentist, shows one screen and asks for the trial or the WhatsApp demo; the trial becomes a $49 year plan, the plan grows by the seat and the room, and ten years of clinics become the case studies for the next country.',
loop:[
['The testimonial','37 of 78','A named doctor, a named clinic, a result in their own words.'],
['The feature demo','Under 50 seconds','One workflow on screen: booking, invoice, billing.'],
['The ask','Free trial','7 days, no card: link in bio or “WhatsApp” in a DM.'],
['The price','$49 / month','Billed annually; seats $9, rooms $13, SMS packs $100–$300.'],
['The proof','10 years','Founded 2015; clinics from Beirut to Ghana.']
],
loopNote:'The loop restarts: each new clinic visit becomes the next reel, the reel fills the DMs, and the DMs become the case study for the next country.',
chexNote:'What a reel does, read from its caption. A reel’s score is the sum of the weights it earns, divided by 9. The weights are my judgement, not Instagram data. All 78 reels are in the library, so the tables count every one of them.',
checks:[
['Hook in the first line',0.7,'A question, a confession, a bold claim or a price in the first 110 characters.'],
['A named dentist or clinic',0.75,'The testimonial names the doctor or the clinic it comes from.'],
['A feature named or shown',0.65,'A screen or module: booking, billing, chart, reminders, app.'],
['An outcome claimed',0.6,'Time saved, no-shows gone, records organised, revenue visible.'],
['A call to action',0.8,'Link in bio, contact us, book a demo, message us, phone number.'],
['Trial or demo',0.7,'Free 7-day trial, free demo, book a demo.'],
['Price, offer or deadline',0.5,'A price, a discount, free months, a deadline.'],
['Event, place or country',0.45,'BIDM, a conference, a city, a market named.'],
['A question to the audience',0.4,'A question in the caption asking for a reply.']
],
finds:[
['37 of 78','Thirty-seven reels are a dentist’s testimonial, median 1,672 views — and the largest testimonials are the largest reels: Dr. Maya Zeytoun at 4,553 and Mariana Karam at 4,084. The named doctor is the format that works.','37 testimonial reels, all 78'],
['19 demos, median 355','Feature reels are the second group and the weakest by views: 19 reels, median 355. The exception is the “procedures you never thought possible” demo — 4,692 views, the largest reel in the sample.','19 tactical reels, all 78'],
['28 · 10','Twenty-eight reels carry a call to action and ten mention the trial or a demo; the 7-day free trial lives in the bio. The feed is built to be watched, not clicked.','CTA and trial counts, all 78'],
['1,992','398 posts, 78 reels, 1,992 followers and 117,639 views across them — no reel has passed 5,000. The audience is small because the buyer is a clinic, not a crowd.','Profile and reels, 22 Dec 2026'],
['$49 → $13','The price is per seat and per room: $49 a month for one user and one room billed annually, then $9 a user and $13 a room a month, plus SMS packs at $100 and $300 a year.','dentiflow.com/plans, 2026']
],
roleNote:'Each reel gets one role from its caption: offer first, then lead magnet, then keyword CTA, money story, personal story (a dentist’s testimonial), tactical value (a feature demo), engagement bait, and Mindset / life as the default. The role mix counts all 78 reels.',
inLede:'What the captions and the plans page say the business charges — the prices from dentiflow.com and the offers from the captions, each line linked to its source. These are the company’s own published prices and claims, checked 22 Dec 2026.',
claims:[
['2015','Founded','“Dentiflow was founded in 2015 with a team of passionate and creative individuals who share a common belief that no dentist should suffer from extensive paperwork.”','https://dentiflow.com/about/our-story'],
['22 Dec 2026','7 days free','“Get Dentiflow FREE for 7-days, no credit card needed!” — the profile bio.','https://www.instagram.com/dentiflow/'],
['2026','$49 / month','Starting plan: $49 per month billed annually — 1 user, 1 surgical room, unlimited patient records and storage.','https://dentiflow.com/plans'],
['2026','$9 / user · $13 / room','Each extra user is $9 a month and each extra room $13 a month, billed annually.','https://dentiflow.com/plans'],
['2026','$100–$300 / year','SMS packs: 1,000 SMS for $100 a year, 5,000 for $300 a year.','https://dentiflow.com/plans'],
['2026','$800 · $500','Data migration ($800) and virtual training ($500) are listed as free add-ons.','https://dentiflow.com/plans'],
['27 Nov 2025','6 months free','“Just for 3 more Days! Invest in a standard 12-month Dentiflow subscription and receive 6 FULL MONTHS added to your term absolutely FREE.”','https://www.instagram.com/reel/DRjyFJUiPxx/'],
['22 Dec 2026','10 years','“Ten years in, it means the world to know that clinics across the globe trust Dentiflow every day.”','https://www.instagram.com/reel/DhQJ9eiA9ID/'],
['4 Nov 2024','15 years of paper','“After 15 years with paper records, Dr. Fares Akl found the perfect digital partner: #Dentiflow!”','https://www.instagram.com/reel/DB8KuW3MyaJ/']
],
libLede:'All 78 reels, newest first. Every row carries its role, its score on the nine checks, the word it asks for, any money line, and a link to the reel.',
calNote:'Built from the feed: five testimonial reels, one feature demo and one personal story every week. Week 4 is a pitch week. Every slot links a reel from the library to copy.',
calH:'The four-week content plan',calW:'Week',calL:' — pitch week',
scripts:{h:'DM scripts',note:'Three messages for the funnel — the trial, the demo and the plan close. Copy one and fill in the brackets.',cards:[
['The trial message','Sent when a dentist comments or DMs “WhatsApp”.','Hey! Here’s your Dentiflow trial link — [link]. It’s free for 7 days and no card is needed. Send me the clinic name and I’ll set the account up with you.'],
['The demo ask','Sent after the trial starts or a question comes in.','Quick question — how many dentists and how many rooms are in the clinic? I can book a 20-minute demo and show the booking, the chart and the billing on your own setup.'],
['The plan close','Sent when the trial is ending or an offer is on.','Your 7-day trial ends on [date]. The Starting plan is $49 a month billed annually for one user and one room; extra users are $9 and rooms $13. If you take the year this week, [offer]. Want me to send the link?']
]},
meth:{what:'The public reels tab of instagram.com/dentiflow, 78 reels from 10 September 2017 to 22 December 2026 (71 of them from 4 November 2024 on). Views are the tile counts; captions came from Instagram’s public embed page for each reel. The profile bio, followers and link were read from the profile header. Business history: dentiflow.com (Our Story, Plans, Features), the Tomorrow Services case study (project 2015–present, HQ Dubai, 1–10 employees), Crunchbase (founders Joseph Sabbagh, Lucien Chemaly and Samir Khattar; a Speed Accelerator pre-seed), and review scores from Capterra and Software Advice (4.5/5 from 4 reviews each; G2 lists none). The company claims 7 days free and a 10-year history; the prices are the published plans. Revenue and client numbers are not public.',date:'Each reel’s date is decoded from its shortcode. All 78 reels are in the library, so the facts, findings, check and role tables count every one of them.',links:[['Instagram profile','https://www.instagram.com/dentiflow/'],['Reels tab','https://www.instagram.com/dentiflow/reels/'],['Plans','https://dentiflow.com/plans'],['Features','https://dentiflow.com/product/features'],['Our Story','https://dentiflow.com/about/our-story'],['Tomorrow Services case study','https://tomorrow.services/casestudy/dentiflow'],['Crunchbase','https://www.crunchbase.com/organization/dentiflow'],['Capterra reviews','https://www.capterra.com/p/10024473/Dentiflow/'],['Facebook page','https://www.facebook.com/dentiflow/']]},rows:`2026-12-22|DhQJ9eiA9ID|237|P|3||
2026-12-21|DhNf7ieuPGB|705|T|4||
2026-12-15|Dg-eic2AusE|811|T|1||
2026-12-09|Dgu1V6suhxV|1538|P|9||
2026-12-07|Dgpri-nuphy|333|P|b||
2026-12-02|Dgcx4aSIaB0|263|M|0||
2026-12-02|DgdAaDlulaS|602|P|8||
2026-12-01|DgaUbZAgbWH|279|T|d||
2026-11-30|DgXeLNjglko|2207|P|7j||
2026-11-26|DgNLrf7M9UA|1681|P|77||
2026-11-24|DgIQy4VOcJc|3220|P|f||
2026-11-19|Df7gLoYuT8r|972|P|a||
2026-11-16|DfzfcCwN8g-|675|P|b||
2026-11-13|DfrRDNLui73|215|C|1p|WhatsApp|
2026-10-02|Dd_uYrPOIK2|922|M|0||
2026-09-25|DdtX8L6uwSR|1010|T|c||
2026-09-21|DdjKm6zsQiz|1296|P|2||
2026-09-17|DdYy81ROJGB|766|P|f||
2026-09-11|DdJijStgUcS|1737|P|1||
2026-09-08|DdBsOUvu5u9|778|P|a||
2026-08-28|Dcld5aTg8sE|1069|T|d||
2026-08-21|DcTQPJ0OvVe|991|C|g||
2026-06-10|DZZp9QCuhiB|1500|C|40||
2026-05-26|DYzciMrI5Il|1799|P|77||
2026-04-23|DXeaPb0CD0G|3665|P|4f||
2026-02-14|DUvm6L1iKL_|1290|M|c||
2026-01-30|DUIv-OhiCFQ|1344|P|7x||
2026-01-22|DT0PHkDCFWD|2805|T|8v||
2026-01-20|DTuzTeRCJSS|1719|T|7x||
2026-01-15|DThspg2COlA|2110|T|c||
2025-12-22|DSkVgBqiPup|2181|E|0||
2025-12-12|DSK-OwGCK2U|1744|P|1n||
2025-12-09|DSCw69viDg0|2679|M|0||
2025-12-08|DSAbQWxCNRB|801|E|g||
2025-12-05|DR4nDz1iP_P|444|E|29||
2025-12-02|DRwl6e3CLSe|3830|E|75||
2025-11-27|DRjyFJUiPxx|1198|O|1t||6 months free
2025-11-14|DRB12_YCMvK|878|C|7l||
2025-11-11|DQ6-xjgiL7Q|3630|M|0||
2025-10-29|DQZLIEgiMIm|1299|P|f||
2025-10-23|DQJ0AtjiOra|3244|P|p||
2025-10-01|DPRWMlSiKaJ|782|E|41||
2025-09-30|DPOnsAXCJ2S|2487|E|b5||
2025-09-12|DOgSht0iHXs|1672|P|b||
2025-09-01|DOD7E_SCL08|1074|L|1c||
2025-08-21|DNntg2OIh6z|1258|P|7j||
2025-08-15|DNYXhMRIiSU|1061|M|0||
2025-08-14|DNVyPlqoVSw|4553|P|7j||
2025-08-06|DNBI_4EI9ru|3634|E|0||
2025-08-01|DM0Q9csIktR|1319|L|8t||
2025-07-26|DMlNzcvIAZb|1711|P|2||
2025-07-24|DMfru2Eojrr|2091|P|7v||
2025-07-15|DMIffkkI_Nj|2443|P|7d||
2025-07-12|DMA2MoyoGI1|4692|T|7t||
2025-07-03|DLo1SV1IzaG|1525|P|7z||
2025-06-11|DKw3QAbIxt-|4084|P|1m||
2025-05-23|DJ_7GddIrUV|1057|P|3||
2025-05-02|DJJvmYRoqvp|1433|L|1c||
2025-04-25|DI3u_cCoQ0D|2330|P|2||
2025-04-21|DItYkMrgYHG|3829|P|a||
2025-04-11|DIT3uMDoe4N|543|P|2||
2025-03-30|DH0mzkfAyEn|2042|P|1e||
2025-02-02|DFk8LXuIW6B|589|T|4||
2025-01-21|DFFiY_cPeZi|485|P|q||
2025-01-10|DEpKTHPplAq|355|T|1o||
2024-12-09|DDXNPjZsZ5t|1545|M|0||
2024-12-02|DDEXMqEtqwA|504|P|7u||
2024-11-18|DCgS_sPtPwo|3962|P|2||
2024-11-14|DCV-xDKsxI4|565|P|e||
2024-11-07|DCEAuKTO_6-|317|T|1p||
2024-11-04|DB8KuW3MyaJ|2487|P|f||
2022-11-01|CkafICstZTs|174|T|4||
2022-10-26|CkLbj_CsNjj|121|T|4||
2022-10-18|Cj3Pj2mp5VP|83|T|4||
2022-10-06|CjYFhA1rmo9|149|T|t||
2022-07-19|CgM1VeQlnyN|88|T|4||
2022-03-15|CbIgZwDKLKd|128|T|4||
2017-09-10|BY28GYCDF4X|0|T|l||`}
];
