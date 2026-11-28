# Browser Tailor för Microsoft Edge

Browser Tailor samlar webbplatsverktyg i Edges sidopanel. Dölj element, spara markeringar och kommentarer, anpassa sidor med CSS och JavaScript, visa sidans bilder, plocka färger och hantera webbplatsdata. Tillägget kan också visa JSON, XML, YAML, CSS och JavaScript med syntaxfärger.

Gränssnittet finns på svenska och engelska. Under **Inställningar → Språk** kan du välja språk. **Automatiskt** följer Edge och använder engelska som reservspråk.

## Installera lokalt

1. Öppna `edge://extensions` i Microsoft Edge.
2. Slå på **Utvecklarläge** och klicka på **Läs in uppackat**.
3. Välj mappen som innehåller `manifest.json`.

Klicka på Browser Tailor-ikonen i verktygsfältet för att öppna Edges sidopanel. Panelen visar sidverktygen för den aktiva fliken och de globala kakinställningarna. Ladda om redan öppna webbsidor efter att du har installerat eller uppdaterat tillägget.

**Visa dolda element** visar webbplatsens döljregler i sidopanelen. **Visa markeringar och kommentarer** listar sparade markeringar och deras kommentarer per sida. Du kan visa ett dolt element igen eller ta bort en enskild markering direkt i respektive vy.

**Återställ webbplatsen** ligger under **Kakor**. Efter bekräftelse tar den bort döljregler, markeringar och kommentarer för alla sidor med samma värdnamn.

Vid webbadressen visas antalet döljregler för webbplatsen samt antalet textmarkeringar och kommentarer för den aktiva sidan.

Klicka på någon av ikonerna överst i sidopanelen för att se detaljer om anslutningen, resurser från andra värdnamn, kakor, dolda element, markeringar eller kommentarer. Kaklistan visar namn, domän och sökväg för kakor som matchar sidans adress i flikens kaklager. Första gången kan Edge be om behörighet under **Visa kakor**.

**Rensa kakor** och **Rensa cache** gäller den aktiva webbplatsen. Edge kan be om behörighet första gången. Rensning av kakor kan även påverka delade domänkakor.

Under **Sidverktyg** öppnar **Anpassa CSS** och **Anpassa JavaScript** varsin vy. Den lokalt paketerade Monaco-redigeraren laddas när en kodvy öppnas. Monaco formaterar koden när du sparar. Tryck **Ctrl+S** med fokus i editorn för att spara. Koden sparas lokalt för det exakta värdnamnet och gäller för både HTTP och HTTPS. CSS uppdateras direkt. JavaScript körs i webbsidans huvuddokument när det laddas, förutsatt att användarskript är aktiverade i tilläggets inställningar i Edge. Töm ett fält och spara för att ta bort koden. **Återställ webbplatsen** tar även bort sparad CSS och JavaScript.

## Bygg Fluent UI och Monaco

Sidopanelen och regelvyn använder lokalt paketerade Microsoft Fluent UI Web Components för ljust och mörkt läge. Edge läser in den färdigbyggda filen `fluent-ui.js`.

Kör `npm ci` följt av `npm run build` i tilläggsmappen för att bygga Fluent UI och Monaco med dess lokala språkworkers.

## Visa JSON, XML och YAML

Öppna ett dokument direkt i en flik och växla mellan **Råtext** och den färgade vyn. JSON och XML kan indenteras. YAML får syntaxfärger med sin befintliga indentering, eftersom indragen påverkar betydelsen. XML som Edge redan har tolkat visas som text återskapad från dokumentet.

Bearbetningen sker lokalt när du väljer den färgade vyn. På stora dokument kan den visas utan färger eller bara i råtext.

## Markera och kopiera text

Välj text på en webbsida och klicka på **Färgmarkera vald text** under **Sidverktyg** för att spara en gul markering. Du kan aktivera markeringspennan bredvid texten under **Inställningar → Visa pennan vid vald text**. Klicka på panelknappen utan att ha valt text för att starta färgmarkeringsläget. Då sparas nya texturval tills du klickar på knappen igen, högerklickar på webbsidan eller trycker Esc. Ångrapilen tar bort den senast sparade markeringen på sidan. Markeringar och kommentarer sparas lokalt för sidans adress.

I kommentarer gör `#` eller `##` först på raden hela raden fet. Använd `**fet stil**` för en del av raden. Webbadresser som börjar med `https://`, `http://` eller `www.` blir klickbara.

Håll musen över en sparad markering för att öppna pratbubblan. Klicka på färgpricken för att byta markeringsfärg, på pennan för att lägga till eller redigera en kommentar direkt i bubblan, eller på soptunnan för att ta bort markeringen och en eventuell kommentar. **Ta bort sidans textmarkeringar** i tilläggets meny rensar alla på sidan.

När du kopierar markerad text från en webbsida lägger tillägget vanlig text i urklipp. Knappar som skriver direkt till urklipp hanteras av webbplatsen.

## Integritet och begränsningar

**Automatiskt kakval** är av vid installation. Aktivera funktionen under **Kakor** i sidopanelen och välj **Neka valfria**, **Endast nödvändiga** eller **Godkänn alla**. Endast nödvändiga väljer den särskilda knappen när den finns och använder annars **Neka alla** om bannern har den. **Godkänn alla** kan tillåta spårning. Stäng av **Automatiskt kakval** för att hantera banners manuellt. Inställningen gäller kommande kakval.

Vanliga banners från Cookiebot, CookieYes, OneTrust, Usercentrics, Piwik PRO, Complianz, Quantcast Choice/InMobi, TrustArc, Osano, Didomi, Sourcepoint, Cookie Information, Secure Privacy, UniConsent, WebToffee och Enzuzo stöds. Tillägget känner även igen egenbyggda banners med tydlig kaktext och knappar på svenska eller engelska. Om tillägget inte kan identifiera ditt val behöver du välja själv.

Klicka på **Dölj element på sidan** i sidopanelen för att slå på elementväljaren. Vänsterklicka på varje element du vill dölja. Klicka på knappen igen, högerklicka på webbsidan eller tryck **Esc** för att slå av elementväljaren.

- Reglerna sparas i webbläsarens lokala tilläggslagring, grupperade per webbplatsens ursprung (protokoll, värdnamn och port). Tillägget använder ingen synkronisering, analys eller extern tjänst.
- Åtkomst till vanliga HTTP- och HTTPS-sidor ingår i installationen. Edge kan be dig godkänna en ökning av behörigheterna när du uppdaterar. **Återställ webbplatsen** raderar reglerna för den aktuella webbplatsen.
- Reglerna pekar på elementets plats i sidans struktur. Om webbplatsen bygger om sidan kan en regel träffa en annan del eller sluta fungera. Ångra eller återställ vid behov.
- Markeringsläget kan dölja en hel inbäddad ram utan åtkomst till dess innehåll. Element inuti ramen, slutna komponenter och Edges egna sidor kan inte markeras separat.
