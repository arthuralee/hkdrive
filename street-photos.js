const sa='CC BY-SA 4.0'
export const licenses={
 [sa]:'https://creativecommons.org/licenses/by-sa/4.0/',
 'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/',
 'CC BY 3.0':'https://creativecommons.org/licenses/by/3.0/',
 'CC0':'https://creativecommons.org/publicdomain/zero/1.0/'
}
function photo(title,author,license,size,year){
 return {title,author,license,size,year,url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(title.replaceAll(' ','_'))}
}
export const sources={
 top:photo('HK MK 旺角 Mongkok Nathan Road near Argyle Street September 2021 SS2 02.jpg','Moaurpoe Tusiwm',sa,[960,720],2021),
 lkfcorner:photo("HK 中環 Central 蘭桂坊 Lan Kwai Fong D'Aguilar Street California Tower February 2023 SS2 01.jpg",'Dorefuom 993',sa,[640,480],2023),
 lkfbaci:photo("HK 中環 Central 蘭桂坊 Lan Kwai Fong D'Aguilar Street California Tower February 2023 SS2 03.jpg",'Dorefuom 993',sa,[640,480],2023),
 lkfsign:photo('Lan Kwai Fong Road Sign.jpg','Wishds',sa,[640,480],2015),
 sohobar:photo("HK 中環 Central 蘇豪 SoHo 些利街 Shelley Street shop Staunton's Restaurant January 2025 R12S.jpg",'ZEWIA dumlwp TELEAM',sa,[900,675],2025),
 sohocafe:photo('HK 中環 Central 蘇豪 SoHo 些利街 Shelley Street shop Barista Coffee Company January 2025 R12S.jpg','ZEWIA dumlwp TELEAM',sa,[900,675],2025),
 sohocorner:photo('HK 中環 Central SoHo 士丹頓街 Staunton Street bar restaurant February 2021 SS2.jpg','Shio Piemnd Wosmvi',sa,[900,675],2021),
 sohost2022:photo('HK 中環 Central 蘇豪 SoHo 士丹頓街 Staunton Street May 2022 Px3 36.jpg','Shauboasiwui CAILIUO',sa,[675,900],2022),
 sohost202233:photo('HK 中環 Central 蘇豪 SoHo 士丹頓街 Staunton Street May 2022 Px3 33.jpg','Shauboasiwui CAILIUO',sa,[675,900],2022),
 sogo:photo('Sogo Hong Kong, Causeway Bay (Hong Kong).jpg','Malcolm Koo','CC BY 4.0',[1280,853],2012),
 entrance:photo('HK CWB 銅鑼灣 Causeway Bay 軒尼詩道 Hennessy Road East Point Centre SOGO Department Store entrance October 2021 SS2 01.jpg','AHAGO DAOSRM',sa,[640,480],2021),
 interior:photo('Causeway Bay Sogo Ground Floor.jpg','Exploringlife',sa,[640,427],2017),
 pedder:photo("HK 中環 Central Queen's Road shop 畢打街 Pedder Street 中建大廈 Central Building October 2021 SS2.jpg",'SZE SHEU gtm 001',sa,[900,675],2021),
 queens:photo("HK 中環 Central 皇后大道中 Queen's Road Central Building shops Hugo Boss Audemars Piguet n Piaget December 2018 IX2 05.jpg",'WOINGA Famoied ORBELELM',sa,[960,640],2018),
 newtown:photo('Argyle Centre Phase1 view.jpg','WiNG','CC BY 3.0',[640,480],2008),
 bank:photo('HK YTM 油尖旺 Yau Tsim Mong 旺角 Mong Kok 彌敦道 Nathan Road n Argyle Street Shanghai Commercial Bank crossingway yellow October 2025 N13P.jpg','FHSING MAgasdk','CC0',[500,667],2025)
}
export const photoCredits=Object.values(sources).map(p=>p.title+' — '+p.author+' · '+p.license+'\n'+p.url+'\n'+licenses[p.license]).join('\n\n')
