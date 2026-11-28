# Provenance

Retrieved 2026-11-28 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`, with 1.5 seconds between requests. The same list, with byte sizes, is in `archive/sources.json`.

Snapshot: every SEP up to and including 16 September 2026 (76 releases, 31 October 2007 to 16 September 2026).

## How the SEP dates were found

- `index/fomccalendars.htm`: links to the projection materials (`fomcprojtabl<date>.htm`) for 2021 on.
- `index/fomchistorical<year>.htm` (2007-2020): links to the SEP compilation and participant key (`FOMC<date>SEP...`) for each SEP meeting.

## Pages used

- `minutes-sep/fomcminutes<date>ep.htm`: the Summary of Economic Projections addendum to the minutes (Table 1), October 2007 to September 2020. These pages do not exist for December 2020 on (HTTP 404).
- `projtabl/fomcprojtabl<date>.htm`: the accessible projection materials (Figure 2 dot plot from January 2012; Table 1 from December 2020). Saved under the meeting date. Two have other file names on the Board's site: December 2012 is `fomcprojtabl20121217.htm` and March 2022 is `fomcprojtable20220316.htm` (URLs below). For 2012-2020 the link was taken from that meeting's press conference page (`index/presconf/`).
- `pages/disclaimer.htm`: the Board's website policy (licence).

## Licence

From the Board's website policy, https://www.federalreserve.gov/disclaimer.htm, section "Copyright/trademark" (quoted verbatim):

> Unless otherwise indicated, information on Board's website is in the public domain and may be copied and distributed without permission. Please cite to the Board as the source of the information. For any photo, graphic, or other material that is identified as being associated with a non-Board (such as materials with a copyright or trademark) permission to copy and distribute such photo, graphic, or material must be obtained from the non-Board source.

The SEP tables are Board material with no other attribution. Licence id used: `other-pd`, with the requested citation given in the README. The derived CSVs are not presented as an official Board product.

## Files

| File | URL | sha256 |
|---|---|---|
| `pages/disclaimer.htm` | https://www.federalreserve.gov/disclaimer.htm | `5c08d8917919462ae03b7040be5567b44cfa0d8301caaa29501dd221e5e22c66` |
| `index/fomccalendars.htm` | https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm | `4e30167e96ef8691b178347e496983190aadd2308fe9537501ad826178545458` |
| `index/fomchistorical2007.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2007.htm | `15ca8fa58392fe0225fa86ca0dc650f44428366eac856da427f3636db09536b0` |
| `index/fomchistorical2008.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2008.htm | `7f43075f3b09dbd178eaaad28bd0720fca9a0d700e75d1bb0d6f2ab1ab9ad15d` |
| `index/fomchistorical2009.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2009.htm | `9c2267e09d8a9f847d7419d8b26d2341d41efba0983d7360a321b99a7dfc8ccb` |
| `index/fomchistorical2010.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2010.htm | `40d3b4366178741f869c2c0bb818867de7378e088b111efa203caac948faac17` |
| `index/fomchistorical2011.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2011.htm | `81c8933fe72a6bbf695538e2d5a0ecfcdaec21fd5a935c2399a2d629d50a1b00` |
| `index/fomchistorical2012.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2012.htm | `d7ec9c342d5e3e2cfc33ddc4ab82b334a5189f2152dc831b2366635c45bf110d` |
| `index/fomchistorical2013.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2013.htm | `9660e175842a40573dff0499591c7b9cb7a5eb41c4c89833aa3ad6e893db9684` |
| `index/fomchistorical2014.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2014.htm | `a5bfe1da3950c68e696f3b839fc7b8aefa5da3f8f13c3d794061aac8452d6d94` |
| `index/fomchistorical2015.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2015.htm | `c18e17f7a95de2c51939017b5f1eb7efc20c362b87a77722ebd6a1e4f020a09d` |
| `index/fomchistorical2016.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2016.htm | `93f3c3735d9f5ccb29468254982a32b610f0b831f07effcf5a2b7f7b1e3431a1` |
| `index/fomchistorical2017.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2017.htm | `f06241155e328483ce94c6ce5bf1fe59c61a4e83c2ce6ca87963e9f24426d28d` |
| `index/fomchistorical2018.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2018.htm | `402cab194d5175ec4fe71ff08a2bf920b14d459852fad7ca26d015846fba526d` |
| `index/fomchistorical2019.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2019.htm | `2a56c3dc0d8399c1125fb1de267e09736f017df87efc056c31e2f6a8f7a48ffd` |
| `index/fomchistorical2020.htm` | https://www.federalreserve.gov/monetarypolicy/fomchistorical2020.htm | `1a49ff7b656cc37f84265dfd8e691f08450176437543b9a9545ae02ecd3bd790` |
| `minutes-sep/fomcminutes20071031ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20071031ep.htm | `cf73b22dae905c192a4d1d9564b41e37ab7dfafa08f416b2aa376f0449d1adb2` |
| `minutes-sep/fomcminutes20080130ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20080130ep.htm | `c4a1fa9d2c78aadd739c5cc89c62ef0c44f1262d3d02c90ceb3938c671a864b0` |
| `minutes-sep/fomcminutes20080430ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20080430ep.htm | `aa2fb656c949e83f622a03d83901b314d974011b8659eedcb612ff99cd6f371b` |
| `minutes-sep/fomcminutes20080625ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20080625ep.htm | `023f9478d507520f2a30bf1ee7804640a602aafe8b7d7ea7ce60d57c4fb318b7` |
| `minutes-sep/fomcminutes20081029ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20081029ep.htm | `74bf678b549bb81ce4d1380acfda9b495dc485b323ffe0039fa5291c3b3b1f5b` |
| `minutes-sep/fomcminutes20090128ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20090128ep.htm | `31f609c7274182187897d7d5ea6c7b2f329792a4af0a723e587d5ebc629fe23f` |
| `minutes-sep/fomcminutes20090429ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20090429ep.htm | `e39a7739301111554ee06884fadfe2630b9954d7ec450a21b6c35675f41ddc87` |
| `minutes-sep/fomcminutes20090624ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20090624ep.htm | `e3e69bb7774be3cc04ba8d1067fd7268c3896b8d40bd2ad82903adaacb3fd120` |
| `minutes-sep/fomcminutes20091104ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20091104ep.htm | `cde6998ac16e2ef7c0f5559ab1ef1364afb9fcd9402dd399d784b64b5af312d0` |
| `minutes-sep/fomcminutes20100127ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20100127ep.htm | `fec848c5e88910cd681293e28bebd54d185da3977057d67c106570996477f213` |
| `minutes-sep/fomcminutes20100428ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20100428ep.htm | `4f7e1b76b70c024888a4523e5bc19ee1e472ae80c463997906b489e30517c78f` |
| `minutes-sep/fomcminutes20100623ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20100623ep.htm | `fc7a25a9378f10f499065b9a6664f806d96521fc736acca40830bce7f2f15a76` |
| `minutes-sep/fomcminutes20101103ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20101103ep.htm | `b9dc748f10a8a3026bb397529b1bc009801b129bcc40f4ae515f68a7bd2da1ce` |
| `minutes-sep/fomcminutes20110126ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20110126ep.htm | `9c2e1c624dd989069644d8164587780e54a0795aee91345b1cc68da676ff7def` |
| `minutes-sep/fomcminutes20110427ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20110427ep.htm | `63dd944e3d67ef23ded192b76fa6e06afd7098d0e447cc7861d3e91262f8795d` |
| `minutes-sep/fomcminutes20110622ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20110622ep.htm | `4c8e2bba464274bebb84ded7981f06c10d66457a147be4eedc4645321753b538` |
| `minutes-sep/fomcminutes20111102ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20111102ep.htm | `b005887e20a419d9ce6c367644a47392651bfd10be995d63178e9097fa4f6046` |
| `minutes-sep/fomcminutes20120125ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20120125ep.htm | `b211890f55d24568d6251639765ea8f1e64a13bb387d62cd8e9a55a77ed3a7ec` |
| `index/presconf/fomcpresconf20120125.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20120125.htm | `faee7c38710e78fe4e22abd1101b9045f033e81a561c890f19597dde62d8dbc1` |
| `projtabl/fomcprojtabl20120125.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20120125.htm | `8cee24a8e83ea1ac2b9c86a6da8b90c648b8fed15b2e67ae3bcbafc3a786abcb` |
| `minutes-sep/fomcminutes20120425ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20120425ep.htm | `b20640f1e2deb1dadea6f528c7c3b77a2461451741f2d07e4bcd6c24a412e688` |
| `index/presconf/fomcpresconf20120425.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20120425.htm | `5b107ac3f0e24b02274fd65f9677c6e8da134d2432432d591d5db4212e5d7f07` |
| `projtabl/fomcprojtabl20120425.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20120425.htm | `5f516046400afa898dfcfde19ed9db937de3e2b580d3fe3804a225fe9ed23579` |
| `minutes-sep/fomcminutes20120620ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20120620ep.htm | `284710f19df26d20b18b26743529f78f0932e3ecd3782a43f4319718bed7e877` |
| `index/presconf/fomcpresconf20120620.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20120620.htm | `ee9a1092136f0af426fdeed4bddc1311b547b063b4db35fb888c7d8db6238c9e` |
| `projtabl/fomcprojtabl20120620.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20120620.htm | `e382b94d45a91ddd87631698271e7e85e5c0dc410279dcbad1c866ed5feb4d10` |
| `minutes-sep/fomcminutes20120913ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20120913ep.htm | `e577230542a7315dbae94476f7873d08e33ad01a68a995acf2aebb4f35a33e76` |
| `index/presconf/fomcpresconf20120913.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20120913.htm | `09db4dc422ddbb30c1dd76701e80c9d8e588aef558dd21727c31e66bb5516eab` |
| `projtabl/fomcprojtabl20120913.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20120913.htm | `ba9b3d17bcd429b7be204f0db4fd7b180be23c00befd6a75feb968ea5a23ddfa` |
| `minutes-sep/fomcminutes20121212ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20121212ep.htm | `4591d33bd01e741992e2194d7856f9694d89964daff64255660fd5e791ac24e5` |
| `index/presconf/fomcpresconf20121212.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20121212.htm | `087f40c47236e86e8248e5ff5daa7048f780483e53ce2adfe6002432800204c5` |
| `projtabl/fomcprojtabl20121212.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20121217.htm | `0803cf1e8a465aab446aeddb33fefbacb5d2f165e586ff935ef0c4cfa4d2c384` |
| `minutes-sep/fomcminutes20130320ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20130320ep.htm | `60b0ea145addaf44e3a668bed9c15b44ffa7513dbbed707c727d4692948fec5f` |
| `index/presconf/fomcpresconf20130320.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20130320.htm | `fb4afdbb1591f7fde0ccb7bdedee02427803c2b73d40e3ec61662db067c3ea07` |
| `projtabl/fomcprojtabl20130320.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20130320.htm | `9a893c8bce7a4664fab998ec3a230c5493c7c0612add9013f36bb759ff00cf41` |
| `minutes-sep/fomcminutes20130619ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20130619ep.htm | `c7b26f05ccc250caad7fe2f00309c04c640c81dabcb4f912598a35409d2ae3f6` |
| `index/presconf/fomcpresconf20130619.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20130619.htm | `a1e558d2a88a1f4605b67e6e4becca5a8e95de1dcc6eaa200e1b51d0ea7c5914` |
| `projtabl/fomcprojtabl20130619.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20130619.htm | `7a9838d8e78c16774aabd63e9593b9ee944ce4ffb6c706d7c66d813a8c7b462d` |
| `minutes-sep/fomcminutes20130918ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20130918ep.htm | `b6cc14060692c58053908dc4a52aa3363830c72a1e0c52e1e6d859bd7784a62a` |
| `index/presconf/fomcpresconf20130918.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20130918.htm | `cb56682207b9089e059d9f9d6674db6e967f1b8e4b870230bfec52c50d11ee5c` |
| `projtabl/fomcprojtabl20130918.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20130918.htm | `f31e96ab67e62a1f81987067123b601efd071f613e64cb65e6afc940c103aa2a` |
| `minutes-sep/fomcminutes20131218ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20131218ep.htm | `94d6706b376086a7af516d5379f195b35d0cf7c47e63d5fd5b0059d9a96c6893` |
| `index/presconf/fomcpresconf20131218.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20131218.htm | `c024bd6fb6e53defe9a2bc7d613a94f2a065cda5d1120270a35c827610f692e6` |
| `projtabl/fomcprojtabl20131218.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20131218.htm | `1d2f0b6989676b5a610099c6c17bf3829586db6b8300b69688e6288b8257e9eb` |
| `minutes-sep/fomcminutes20140319ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20140319ep.htm | `26d339f3fb37b93c1ce16b084f022e07288fb65d0c3d0c38e4f91ef28dc56a61` |
| `index/presconf/fomcpresconf20140319.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20140319.htm | `c79a16761b77496e581fc7a9b17f2f67a9b3ebfc75997ccda9df5f8c4bd41935` |
| `projtabl/fomcprojtabl20140319.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20140319.htm | `3abe06f022d75f42b1ff99e28b712eee17ce80a9fcb3fa16ad012c75fc498042` |
| `minutes-sep/fomcminutes20140618ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20140618ep.htm | `c85b25afaa91dbe206dc2bc333185e404459454d91e0021338f11fccc2d9ddb8` |
| `index/presconf/fomcpresconf20140618.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20140618.htm | `8491f5e8df5f80f4e53f1772974931f73129dc686d17207d128ddf0a73e448a8` |
| `projtabl/fomcprojtabl20140618.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20140618.htm | `e8388aa422d532f6a609da6e1facf2c72a6decbb5d3ef5fed89ac62941cbfd8b` |
| `minutes-sep/fomcminutes20140917ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20140917ep.htm | `f74281fea1143400e46699e76957dba734f507d1e461db0d6789df66ddf46fe9` |
| `index/presconf/fomcpresconf20140917.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20140917.htm | `58dccae515e0543866d41f68ab2be02ffe0a893a6e9ecc24732745fcff2f2ac0` |
| `projtabl/fomcprojtabl20140917.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20140917.htm | `4f18dc61790ee11db11d28aa6fbbba3911b7ab2d4ac2daf2437a63ff001ad74f` |
| `minutes-sep/fomcminutes20141217ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20141217ep.htm | `812c84ef134ab261298cd2431ed763730052f6f8eb175bfb1b21d23e5c6035f2` |
| `index/presconf/fomcpresconf20141217.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20141217.htm | `2f37c19307f1008212ca47425141c4a1124c4306f0656ac8e651e80a26a5b8b0` |
| `projtabl/fomcprojtabl20141217.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20141217.htm | `b6817e256d82029a08817e3fa33166ff5b5dc8bb9ca74f9b718b136c0450e4f3` |
| `minutes-sep/fomcminutes20150318ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20150318ep.htm | `93678330802c7e380c43145aaf27f3c00c0f258edd77e6ce673fcd554531c757` |
| `index/presconf/fomcpresconf20150318.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20150318.htm | `c4f24fb0bad25ebe95651cd38b59f2596a0817ef6b0a7d45f8f0888b1b38ee19` |
| `projtabl/fomcprojtabl20150318.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20150318.htm | `c860bc8c60efe17904e9ac60ce59b411a21ae1a6ddf778e2bf6344cdc601113c` |
| `minutes-sep/fomcminutes20150617ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20150617ep.htm | `9fcca7254b636d4943d4c70ec29af29faba9cd4081d75e932eb26ea7ddb27e22` |
| `index/presconf/fomcpresconf20150617.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20150617.htm | `56b9358632b8805e87c7b4e918f70688b0e56bab01e1255e439cdf55d40723b3` |
| `projtabl/fomcprojtabl20150617.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20150617.htm | `a48249508b3df3bdb3d10cb688b39c4efdec1d0b33ea2c2db65e0bdb5dbc5023` |
| `minutes-sep/fomcminutes20150917ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20150917ep.htm | `ac5f66bf93598e1d01b4028d8675f9b139148ef9ff8a759b58dff4c107cc6203` |
| `index/presconf/fomcpresconf20150917.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20150917.htm | `133997af034d0216e2cdad35c77892a3ffa0f9ce542e33faed9ad398f662bbaf` |
| `projtabl/fomcprojtabl20150917.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20150917.htm | `13f76dbb20763295a58a085e617fa99183391d2f3a7ed9163306f32b00e5c458` |
| `minutes-sep/fomcminutes20151216ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20151216ep.htm | `d679f8885559830878ff6b3f794fbd4ef174c374694ba93f886d2fb1896958bf` |
| `index/presconf/fomcpresconf20151216.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20151216.htm | `e7cc50120632f3af64c9f6cd8d167c6790ba6be62131d808f2b45626284a669f` |
| `projtabl/fomcprojtabl20151216.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20151216.htm | `2ef0b3649332050ec303474903791912c7914c47e24b0f1f2f3b2dd8710ddad3` |
| `minutes-sep/fomcminutes20160316ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20160316ep.htm | `be78c3413e775d839fd3bee5ae1c922e15f4489d5a287f76d575bf448725e717` |
| `index/presconf/fomcpresconf20160316.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20160316.htm | `6eb85a3573e2e1234ef177c84b08174ed193d45c755a72c6b93ad57f8735a5df` |
| `projtabl/fomcprojtabl20160316.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20160316.htm | `f919554c97787ed626a37307cbf95c2e81b24d82090e315f46089c7e746d587e` |
| `minutes-sep/fomcminutes20160615ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20160615ep.htm | `38258aa4c5aa28b2dbc12f464b8703e28d198c3646867ee2e8796595a70e2007` |
| `index/presconf/fomcpresconf20160615.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20160615.htm | `88ba92865a401ee9ff462fe6ad385638be685534242d6994017a130fb8fa3ea8` |
| `projtabl/fomcprojtabl20160615.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20160615.htm | `e43ff65eccdf1584450dfa2bc3dbb3daf59fe2eafcbb0c503610a390b0bf9d30` |
| `minutes-sep/fomcminutes20160921ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20160921ep.htm | `821f9c2fc1a937b8420dce68a6f0a048c549a7272709d63a92e39bc68aa97bc8` |
| `index/presconf/fomcpresconf20160921.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20160921.htm | `168d06ed8716a0416253c744ec1ad20925edcbc4a62160510ffbdb7a17869e89` |
| `projtabl/fomcprojtabl20160921.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20160921.htm | `acb5f61f6087f7f4ceb1503a5da105188ed517dfbf6dbc4e633a551c5cdcd8c9` |
| `minutes-sep/fomcminutes20161214ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20161214ep.htm | `5e92f9b98214c9b0ad7d840da313b37fb8c3f26f51918a2d2b7fb9c14a7d44b6` |
| `index/presconf/fomcpresconf20161214.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20161214.htm | `c946dd548fa214205f76d60e7bc74da750f7296a85cb7b10fffd0067c8f29214` |
| `projtabl/fomcprojtabl20161214.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20161214.htm | `494052647b6775b6d814abadd6c34bb2185fe71edc7952c88ba375d68a3f29ab` |
| `minutes-sep/fomcminutes20170315ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20170315ep.htm | `b24751684c13f0377e280e35aae145f25b706628c3a19371456ea285db4a1e0e` |
| `index/presconf/fomcpresconf20170315.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20170315.htm | `7b6ad0b8da1f767524e83f80aff5abe06ad4f92945216447e20c7ff1ee374a01` |
| `projtabl/fomcprojtabl20170315.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20170315.htm | `3afc66042087efa79357e466d4c5216780f47a0f5e2ff9b5fa434f0b2df707ef` |
| `minutes-sep/fomcminutes20170614ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20170614ep.htm | `ad3b566c6802f8448ab40064c4815ecffc07bae7d262f4b281813a6dc0a225fd` |
| `index/presconf/fomcpresconf20170614.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20170614.htm | `57c13bf27e2cec5cb475cfaa40aedb8dcf775c484d0540592a163a7709b04ec9` |
| `projtabl/fomcprojtabl20170614.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20170614.htm | `0c09e14434916bacc5c6c9a833982739bc57c247f89ab420871c1a39cf15b40f` |
| `minutes-sep/fomcminutes20170920ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20170920ep.htm | `1a2705002965cf40ae67299ae4aa8d3dc9fa3bdc463e12ca1cfbc1b5380062b2` |
| `index/presconf/fomcpresconf20170920.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20170920.htm | `93a55e8943baaf15861f75e77223e1656671975d5c030a96e1c36f9d3764c8b5` |
| `projtabl/fomcprojtabl20170920.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20170920.htm | `e575966ce49b1ec4cd87a5f36aed8501cbf984adc8e5b405ae1fb3395068dcf0` |
| `minutes-sep/fomcminutes20171213ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20171213ep.htm | `01b69d87a6d1b7b87eace8360b0b54b5e40c2b8915be72355c34377b0a10d951` |
| `index/presconf/fomcpresconf20171213.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20171213.htm | `68ff6f901881bc32cedc5b48ab9804fc07afdc42985fbbbaaefeea3a42127f95` |
| `projtabl/fomcprojtabl20171213.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20171213.htm | `66f2266e20ceaddf2700943232909881499dae22bfa77bea5cea1c09d9fc7a18` |
| `minutes-sep/fomcminutes20180321ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20180321ep.htm | `5600be602e9952849ef10907e6be78c2ed00f92d797f7b6361841d9ecb342232` |
| `index/presconf/fomcpresconf20180321.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20180321.htm | `cc468a1662aed8b79ee43a1f69c295a2b683157886f31e852305fd79227fb262` |
| `projtabl/fomcprojtabl20180321.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20180321.htm | `bdd660716bbf7840a987e463294481924f01c00e024c7c32693c9f328c7d04ea` |
| `minutes-sep/fomcminutes20180613ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20180613ep.htm | `57b0fafa25701781b1142e4be5873628e04ded28188797d27c6e0cb854fc1fb7` |
| `index/presconf/fomcpresconf20180613.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20180613.htm | `84bcf3d0005466f8a269a3e0890110e164002d8535fba3b3e84d4a9484811e0b` |
| `projtabl/fomcprojtabl20180613.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20180613.htm | `ac79f839605f1fef7709372bbdc8b51471c2c94f0115acf4d90b7dee064c0da9` |
| `minutes-sep/fomcminutes20180926ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20180926ep.htm | `8b59acfdae89e80fbc87d76f09f80f3731a8bb49c68b3299c94b52cdaf950e82` |
| `index/presconf/fomcpresconf20180926.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20180926.htm | `e5b444ba60ec96475168521ef9331613b0fd8668068e58217eb93cc1f9c41d1e` |
| `projtabl/fomcprojtabl20180926.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20180926.htm | `8d356700b888b1f943810cafa88ca647e8a6e8ecfd52e3909725e99050c790e4` |
| `minutes-sep/fomcminutes20181219ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20181219ep.htm | `2da7fe5af7b634dcb816614e28e9345e3f69c76ae3ffccbc3659d145f69e3af4` |
| `index/presconf/fomcpresconf20181219.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20181219.htm | `08a179ba810bc81950c456f16049029110bf8715682182f27a2199af7d3af7a2` |
| `projtabl/fomcprojtabl20181219.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20181219.htm | `4d4962545897d1da148c27333087d5c3b84c96b6a4b44f93925cd8b2f079ac66` |
| `minutes-sep/fomcminutes20190320ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20190320ep.htm | `2211dc340b7a922f782494af1caaf88dcee6a05953e7cda48aeca9c848e960cb` |
| `index/presconf/fomcpresconf20190320.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20190320.htm | `d83c45c46b3655ddda24440666675c245dbf03db2dbcbd2852527f4e19695b10` |
| `projtabl/fomcprojtabl20190320.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20190320.htm | `8c0bbe9a10fc6daaf7f301657b33e655be74d9ffb023eeb86d020cd322c9a992` |
| `minutes-sep/fomcminutes20190619ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20190619ep.htm | `8e826fe76cdbbb75c3ae175459b2aeabffbd15569f9bb69012dbb21593957b16` |
| `index/presconf/fomcpresconf20190619.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20190619.htm | `e1aa387f8346b8cd310e0acf4a72a783ec4204bdf6ec1e5046da12c418e93f0b` |
| `projtabl/fomcprojtabl20190619.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20190619.htm | `8ae107f54e89f2c6fb40ba650807dc6a0caa25c59b75eb532423be98e7264a46` |
| `minutes-sep/fomcminutes20190918ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20190918ep.htm | `2a05c8a332cecda2aed0d595af90b7e63f07164b1dc7a5ebfc677de357a17c3c` |
| `index/presconf/fomcpresconf20190918.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20190918.htm | `a1fe3a663329a74e62fa49ad45b5ef6edea2a9e51181f156280dfc217970ee6d` |
| `projtabl/fomcprojtabl20190918.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20190918.htm | `e7dd5521d9dc89caf97daef522b8313a554481ae2133f1eab0a82bce96a2ac06` |
| `minutes-sep/fomcminutes20191211ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20191211ep.htm | `20df108cadecb035cd86e4c7386423be1402e3bf30cd89e07a7800e53cf70a2b` |
| `index/presconf/fomcpresconf20191211.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20191211.htm | `b21882f07b847cf7218fbaedea52eb36e73c5f683b694c794a519cc02c2e17d3` |
| `projtabl/fomcprojtabl20191211.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20191211.htm | `ceb08e2375bf49cfd9ed183a94cc66c29b31ece9584fc1edb12da7f3f499d2df` |
| `minutes-sep/fomcminutes20200610ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20200610ep.htm | `dabcb913cd1ae44876fa44e6f5631fbd0c9d3fb1b934c527499a989ccb854d6c` |
| `index/presconf/fomcpresconf20200610.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20200610.htm | `969a5e667b860ae289a7b40cd2dbbaa85cbead00d54cc396554f13fe89ffc83a` |
| `projtabl/fomcprojtabl20200610.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20200610.htm | `8fa22c92cec8b78e9a155ac91cdaf28300369e773bbd0fdd73f0d00b25f7f186` |
| `minutes-sep/fomcminutes20200916ep.htm` | https://www.federalreserve.gov/monetarypolicy/fomcminutes20200916ep.htm | `3d6fc001a3d6e8e97ff0aff8b3faef6fe7a4c0a4b57e81ccc9cf2c2914aa5af4` |
| `index/presconf/fomcpresconf20200916.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20200916.htm | `27200610d880922b5dabfec6f261a9c8e9cd2d4ea78cff370946f9251f8e2cb8` |
| `projtabl/fomcprojtabl20200916.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20200916.htm | `8e1f58174d12d4104476b4ad980413297b9859916b49b7f5accf8cfcd1c7c16c` |
| `index/presconf/fomcpresconf20201216.htm` | https://www.federalreserve.gov/monetarypolicy/fomcpresconf20201216.htm | `f5cf3335896f2be9a10099bd6ff6d482fe8e9ef63a28970739ec42e13c5c72d5` |
| `projtabl/fomcprojtabl20201216.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20201216.htm | `f224221d562da6e9e479296e284b3397ff76925bf90ce75e1a78196e0d6e6369` |
| `projtabl/fomcprojtabl20210317.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20210317.htm | `5ee41e82f8a15ce449550f42ce2c296ac5ad066a04a5b17a1a1ef59150b073f8` |
| `projtabl/fomcprojtabl20210616.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20210616.htm | `c1ef3ca1f3e4dd8d14256d3f6e81f6dba2239c77948a3f042b75a42b3b0ee874` |
| `projtabl/fomcprojtabl20210922.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20210922.htm | `01e450d986f1d59002cab14d8265dbdd784aadcbc081616ffce55b07ac7d6403` |
| `projtabl/fomcprojtabl20211215.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20211215.htm | `95d83aaeb13e0ce624e5606c7f8df25e530634e2b7a249b616a979bc0d082ef3` |
| `projtabl/fomcprojtabl20220316.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtable20220316.htm | `b96b130ba02ebd599489abc24d78be6eecf503879944d148c4bbf11e0050cf56` |
| `projtabl/fomcprojtabl20220615.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20220615.htm | `6a56438bb68276be8b4faa5d7cd28fde334431b921bfe0084e0baab5c3f0ef80` |
| `projtabl/fomcprojtabl20220921.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20220921.htm | `024ad9cac8438307b93c77995e52284e29e2ba719e205932ad67473d27307ac9` |
| `projtabl/fomcprojtabl20221214.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20221214.htm | `632a24987bd6d93961e34ca12b81d2d330c4a5ff2387bd94aeea723e0402db0e` |
| `projtabl/fomcprojtabl20230322.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230322.htm | `a393a5964496df70508e74d861fd5fe7b0f246c888c92a4e998149e0d91c8ab8` |
| `projtabl/fomcprojtabl20230614.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230614.htm | `98cf5461a11c1939f8cb519bea35dfd61a45777d2aa210dfa1b95ecbec761b02` |
| `projtabl/fomcprojtabl20230920.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20230920.htm | `9fb752f5563470acb697b78eb473d4984e6049afcf1a74baaf13c911878ba692` |
| `projtabl/fomcprojtabl20231213.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20231213.htm | `c594d7daa3aaf9058f14380994badb9e0bdf29a35080d2527f665cb12293c7a2` |
| `projtabl/fomcprojtabl20240320.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20240320.htm | `1958b91e80328eccdb523948870c0f962bddb5d2f96409081f0e275338bb7d56` |
| `projtabl/fomcprojtabl20240612.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20240612.htm | `92b334a336bca9df3fbf4bf37f4865f79d7ccdc07d8e5a76621ff230749c3f99` |
| `projtabl/fomcprojtabl20240918.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20240918.htm | `ad01ca51724daeb6fd1f1e225432613a0dcc3a780f4837b17af3c08add333680` |
| `projtabl/fomcprojtabl20241218.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20241218.htm | `f17c1c78f076cd82966135a9e38d26664b8e98281e73da8564eee19878498cbd` |
| `projtabl/fomcprojtabl20250319.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20250319.htm | `1bfb31c4e4cba61b006430a0d4a9badc5f3033949a3e30202e1c4ebb1dc02658` |
| `projtabl/fomcprojtabl20250618.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20250618.htm | `e29f430d8979dc5044b13c825e3c24105bd142f543b805ddbf8dd739d35d5dcb` |
| `projtabl/fomcprojtabl20250917.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20250917.htm | `3f10828edd7f766ee3d44fc503e2815be6b7039a83b636c2f371cab093c99a0a` |
| `projtabl/fomcprojtabl20251210.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20251210.htm | `35a6daaa3f2129d70b076fb5d433409e425e065429f68254a1a3baefdec323ba` |
| `projtabl/fomcprojtabl20260318.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20260318.htm | `b7d668d7134e6b42d7ffe215316a099ba680dcc364d2ed5ad982d85110a34852` |
| `projtabl/fomcprojtabl20260617.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20260617.htm | `e1a816f28158d5ff51624ea4852d40d75b68c276abaf2002def1c91a58ac4308` |
| `projtabl/fomcprojtabl20260916.htm` | https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20260916.htm | `de04c2d68e0e6f53b0a33b911e8dc9046c920dc4669986741dde49ced5bfab35` |
