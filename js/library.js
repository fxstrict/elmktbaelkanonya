/* مكتبة الكتب والموسوعات والتشريعات: [اسم القسم، [[معرّف مجلد درايف، الاسم، أيقونة]...]]
   كل بطاقة تفتح محتوى المجلد داخل التطبيق كبطاقات كتب (مع مفتاح Drive API) أو تفتح المجلد في درايف بدونه. لإضافة قسم: أضف سطراً هنا. */
/* رسالة «فعّل الاتصال المباشر بدرايف» الصفراء مخفية مؤقتاً عن المستخدمين حتى يُعاد تنظيم الكتب والموسوعات.
   لإعادتها: اجعل LV_SHOW_SETUP_BANNER=true (لا حاجة لحذف أي كود). */
const LV_SHOW_SETUP_BANNER=false;
/* 1.31.6: أُلغيت بطاقتا «موسوعات القوانين — كل الفروع» و«أكواد القوانين المصرية — كل الفروع» (معرّفاهما موجودان في docs/UI_BATCH_1_31_6_REPORT_AR.md للتراجع). */
/* 1.31.8: أُلغيت بطاقتا «صيغ — تصفح مباشر من درايف» (1-rWLG-7u7fEmUPUag7CropYZ-4tz8fvJ) و«المكتبة كاملة» (1-3uL6M5-04gvwn-G2luZXWIalMzb4UFx) لأنهما تفتحان درايف كله؛ وأُضيفت كل المجلدات الفرعية لمجلد «اكواد القوانين» (1-h6vQro9V7_b_fy7WAo1QOBg9zlwsBRJ) إلى قسم الأكواد، ومجلد «كتب قانونية هامة» إلى «مراجع أخرى». للتراجع: أعد البطاقتين بهذين المعرّفين. */
/* قسم «أكواد وتشريعات» يظهر في تبويبه المستقل (codes) لا في تبويب الكتب والموسوعات (lib) — البيانات نفسها في LIB دون تغيير */
const lvIsCodesGroup=g=>/^أكواد وتشريعات/.test(g);
const LIB=[
['موسوعات وكتب القوانين',[['10I-pYBmNkTccvO4vqDlkcs-5mQA9pde-','قانون مدني','🏛️'],['10Bmc0LG2_fgCr2u83ZTWRlrdRPdAfjBZ','قانون المرافعات','📚'],['10S4IRvZqjUPQmMbdjwYV9iUO6ftSS6TO','قانون الإثبات','🔍'],
['102uqGAQsl_nEAXma5vIKerQNfWXot4an','قانون جنائي','🚔'],['104MYyBbljCGzntjV12fTZY2a1lHEPXNt','قانون العقوبات العام والخاص','⚖️'],['1-w7LzW_KvnY0GwzYcQpq9cxWGaRMDyEq','قانون الإجراءات الجنائية','📜'],
['10uLZcj328q-N9hgDFgHxFxC8WNWeTKmV','قانون مكافحة المخدرات','💊'],['11BcRSo4FGLGowWKmbIiqrzgkR2FwKAYw','قانون مكافحة الدعارة','📕'],['128YloD9NzdfPJkj_NpnM23VsDknfYOWH','قانون أمن الدولة','🛡️'],
['10tvEgYrLvfTdZJrLmhRpuJIvbf1kj3wE','قانون الأحوال الشخصية للمسلمين','👨‍👩‍👧'],['10uJZXzb_3T6cunV0uoaYfMHU7xaWKO9F','قانون الأحوال الشخصية لغير المسلمين','👨‍👩‍👧'],['11G_eauDY-hlivYf7kjNw7IH_hm2BSYcG','مواريث','📘'],['11_YXqJQMEByZOw-4pDwB-B_ITpxqN5pF','قانون الطفل','🧒'],
['10R1zpOklaZlhiMV2YL-YtIk9cBGm_d4U','قانون الإيجارات','🏠'],['11aJJyENFCiVmiIjaz_2s14hf4TM2QUWB','قانون المباني','🏗️'],
['10_l1JL2EtEQTSzT9j19A4BH4Sjz4yhfN','قانون تجاري','💼'],['10h0nvTXaqfp49ftXAiYskSv-7v7DvPVi','قانون شركات','🏢'],['11K0H6R37TfhYH5mDJNYkgeeRKxanSDSN','قانون الاقتصاد','📈'],['11bEXlAqR_tojPnCJadmdZE9e4KY24esZ','قانون التحكيم','🤝'],['11r4QUtTzQJ_gMxCisrH7f4XEDA1e3Hep','قانون الملكية الفكرية','💡'],
['11R3WUC2_5Q-sKzZDLNTkpnhD0ibWRA9j','قانون العمل','👷'],['11D9jB7Io-EiF5Aig4bakY8HT3vtbD3v0','قانون التأمينات الاجتماعية','🧾'],['125oLYa91bKKirobiGFRylmaaD2ZEgtaD','قانون الضرائب','🧮'],['11_dpJM-n04vJw17YZRW-jsRgNYSsSJg5','قانون الجمارك','🛃'],
['13a4HVx7MxBIlsrQFN-N-lH5_xgXpPBao','قانون دستوري','📖'],['10ntHCiujqVZOH3pEDMUucRSgGRnaMvS9','قانون القضاء الإداري','🏢'],['120QYE96o3Dlow-Mwuuoye8I-a4XW5Q73','قانون هيئة قضايا الدولة','🏛️'],['11a0BWTajyDm4G79JWzvLAfG4SAU4SVH-','قانون عسكري','🎖️'],
['11sEjJKmLa5w9BBPEFbq7wMll8ksyniPY','قانون المحاماة','👔'],['11I1ePWq7vQIIjIfkCzbbuXfEMJdjT7uM','قانون التشريعات','📑'],['11mUEHCSjfExTzO0dMV2dQZINt_V4tgiJ','قانون دولي','🌍'],['11pXxl_0vRf56kKQFOtwZT0aHeNGrLtnv','قانون حماية البيئة','🌿'],['125ZurliuWbIh7f1fMHI8sHnMBE8J-aN4','قانون المرور','🚦'],
['12CY_7NzVkKLnDkJ7BnP546cRlGnEaRdB','موسوعة الطب الشرعي','🧬'],['12CRXdyuMqdCZ7f-UJtnNF4y0fjcMbGQC','موسوعة حصاد المحاماة','📚'],['12BMvkKAiPGp4ZoxV_yvHsTEBZfkCh3i9','موسوعة دائرة المعارف القانونية','📚'],['12F0TUpZW_u1RhmT4tO78p0zNzyV7wWWP','موسوعات قانونية متنوعة','📚']]],
['أكواد وتشريعات (نصوص القوانين والقرارات)',[['1KTQcr_BLnSUI7T1_BnsTHRwLsQJTqbaf','الدستور','📖'],['1H3oe6ghLqFuFfMJ1lYrTO3ADSm4TGeRm','الإجراءات الجنائية','📜'],['13SfxcEiF3ObgFfAkq97eLIgmuVZNAxn-','العقوبات','⚖️'],['131YQKtglXRZfNdTfDUtB3L_bECIknyzL','السجون','⛓️'],['1LHP0ICLBxwWaPGoEZZsghXGeJqzY2JNu','السجون (2)','⛓️'],
['1GibGKIlv1k3YguPCfGh2-Tc1_is7j61a','الإثبات','🔍'],['1L6-QpQkRVppr7mS-bl9Bw-iwWh_orSt3','الرسوم القضائية','💳'],['1J3o6akJNsCYM4zl2FWOmrumrzSt6_PBD','التحكيم','🤝'],['1Hl42RZhrnUtPMPJC19DFrY7vC0plKJ6P','الإيجارات','🏠'],
['1IjXqUniBkDqwAv3LraFP5wqvE9OFw_Rp','التجارة','💼'],['14X6c0EXwZbXFHEXrDlQ1betJXI9-DWSn','اللائحة التنفيذية للتأجير التمويلي (ق 95 لسنة 1995)','💼'],['13iUPSfxG2TKXi7EPTyOn3J8ubQ4vMcOa','العمل','👷'],
['1JDXeVHhRtze01Kthw4_T5b9MqhYKGZhS','الجمارك','🛃'],['1J_t8k3kqHTooSSrPoBppN52PA74cOBnU','الحجز الإداري','🔨'],['1JeYFB4_LDd6038FWZzdE4kAj5EL8qj55','الخدمة العسكرية','🎖️'],['1HgyBzqeN3NDpOPOW35DBagV4ThADPN4X','الإدارات القانونية','🏢'],
['13F9Q_XnevVXaAsJSh3MuI8syH5y-Qyn5','الصحافة','📰'],['14IwS6GIyBN1BKDvdvCAghaLZKsEMWfzK','العيب','📕'],['1JozljfRcnGPgDi-GSf4wvZLQEVh7pfkw','الخمر','📕'],['14NOEsjtKzFgU9vWv6BenP6mDGLDqSlFT','قانون الجمعيات والمؤسسات الأهلية (ق 84 لسنة 2002)','🤲'],
/* 1.31.7: كل المجلدات الفرعية لمجلد درايف «اكواد القوانين» (75 مجلداً إضافياً) */
['1w1Dk-EfMpm0RQlQbMRHthdA7-WGr4rhc','الاعلان العالمي لحقوق الانسان','🌍'],['1VQktjYOClDb7t68x9o8ZGpK1-wXxTXHl','البناء و الهدم','🏗️'],['1x-T9CFqe_ULGTEMaHnWQ9EKn450AvsS8','التأجير التمويلى','💼'],
['1heSnKZ7N-e8Vf_kKhyziRh-5tiOJDT7y','الشهر العقاري','🏠'],['1cqRX9-_0HtEBcxHe07wEJlRSK2LBbWSF','القانون المدني','📜'],['1zmmQw9aWLOkRDcNftW8nTGNty9eAWsvI','الكسب غير المشروع','⚖️'],
['1bfJ2LcchIOjpvLaj-e_Jacbt93BaH7Pt','اللائحة الداخلية للمجلس الإنجيلي العام','✝️'],['1RYz7s4j6nIo4UmUzZITTMHMA0x-9sPCU','المحكمة الدستورية','📖'],['1dvbf3W1LHfheQ6Ef4JzX399DBrgGq2-7','المواني التخصصية','🚢'],
['1stqvQAm65lEnWHoAlR80Ka-Hv739mkZV','النيابة العامه','⚖️'],['12xdiFVJN1byzvHd_EGq5GICgCgvrHG4c','تعديل قوانين 2020','📜'],['1KAgz1yHArvm6NDm-DCAQogwdtXbFubhb','قانون إنشاء وتنظيم إدارة التصرف فى الاموال','💼'],
['1pkmYQl_P46jBUcZ9wYPBmHgDqNTwdt0c','قانون الاتصالات','📡'],['1YmHeZVSI4G6zGUNAMJpuKMwFY1E2sT0n','قانون الاحكام العسكرية','🎖️'],['1GfAywy0jNCplBnDsRWlZvw6MMZcVc2By','قانون الاحوال الشخصية','👨‍👩‍👧'],
['1_iRa2yOLt-ktlM2LGZyFnku6qvTUTVzW','قانون الادارات','🏢'],['1tXDRwnLsVMtrjkGo2E9Sc_QcSo_TyyW9','قانون الاستثمار','📈'],['1wlCc4vshg0q6f6hqBHK3p6hWSbSqGKEj','قانون الاسكان الاجتماعي و دعم  التمويل العقاري','🏠'],
['1kpnw871r30urWG9kIFtWnUyCcYcrJ4ME','قانون البنك المركزي والجهاز المصرفي','🏦'],['1lCUkYwxxNAQXuXEc86isbxwwkwpTWfky','قانون التأمينات الاجتماعية و المعاشات','🧾'],['1agSOjwKN1yLw_xm3WbfxBoKnbhVezX6E','قانون التجارية البحرية','💼'],
['1Y2DRpPcsCjNonIIS2xmOsyK2v00ytcFi','قانون التصالح في البناء','🏗️'],['1EdGWkNfpHxu_Q_0Fair5ulXKXgkYVYTV','قانون الجمعيات الاهلية','🤝'],['15Z6lQL3cTiJaDqEctbVMfiUq8sgnjcc9','قانون الجهاز المركزي للمحاسبات','📜'],
['1i4oKO_Tiv_MmSRTSzDPJF0jB9FOlNNgz','قانون الخدمه العسكريه','🎖️'],['1yeESS_9plEIyfhI7GagA59Yz89SVmcp6','قانون الخلع','👨‍👩‍👧'],['16a_3a8vf8Z-R9L-WEHMzF9Htq28nkx38','قانون الزراعة','🌾'],
['1q3F626NXkOWfPFB0SGCLVzPLvrNMoiFH','قانون الضريبة على العقارات المبنية','🧮'],['1sd_FHbylcEbSbvys1efzjAv-Vqya5w4G','قانون الطفل','🧒'],['1Em5PUe1yNhkUIX290YXCP_KL7-iPVhjG','قانون الطوارئ','🚨'],
['1e22VjO0n7osBUkggdSsqFpz7Bz1dcWJG','قانون العلامات التجارية المصري','💼'],['1AL6c9kWBuQinzWaoUN3N1qJ_QtNmExMx','قانون المباني','🏗️'],['1Pr__DBnG4fl7f8C8kgZaz95TkpV0w3Jj','قانون المحال العامة','🏪'],
['1CS2LOjBMrwurlS-ZtCWwODrdps1l8fSK','قانون المحاماه','👔'],['15vwq53wa0ijECH3R1Ak7kEUK3lrzePPH','قانون المخدرات','💊'],['1HoWuPOm92A3I5rsw3SlCDSBikt_yWl4G','قانون المرافعات المدنية و التجارية','💼'],
['1cQ-zupn_ND932SbjLf-q0vddHu7kLDcS','قانون المناقصات و المزايدات','📋'],['1Nz0hN8ghLrQvszqMbI2A7IYmn1dqssB7','قانون الميراث','⚖️'],['1mJO9ZurM2VTuIsIBO_elz3cs65iHANL1','قانون الهجرة','✈️'],
['1tewz5SrAE4_4We3jfZKn0Z5rjhlGHdVn','قانون بإنشاء لجان التوفیق فى بعض المنازعات','🤝'],['1jZSZYukhbuhfTIa7l7io0QNgiy9qwQ_O','قانون بإنشاء و تنظيم نقابة التكنولوجيين','👔'],['1U40Fwf4qVG3beLNIOd55LttywnqrebXt','قانون براءه الاختراع','💡'],
['1nARpZuhyVNLXQbadk84p_o7o5_nVAoUb','قانون تنظيم السجون','⛓️'],['12ZwpjMXa4kFm8yTRVPB6wdB_3oHOHWdt','قانون تنظيم المجلس العالمي للمرأه','🌍'],['1zIAs51j3U90yvcboS3hbZ1sYkJZc8w37','قانون تنظيم المناقصات و المزايدات','📋'],
['1hdZlYix7U3mkYeha6xlo7GNb5oVjvWJL','قانون تنظيم تملك غير المصريين','🏠'],['1_yIGwKKPkhKr8cW1m0Sa8-jlfyjxm_lT','قانون تنظيم ممارسة العمل الاهلي','🤝'],['1Iabj78nDzzdkD7iX0C7Zl97xIAepdOk0','قانون تنظيم و تشجيع عمل وحدات الطعام المتنقلة','🍔'],
['1n0D0MBCHeEQZsIABM3gz6-fc4oqXJCPl','قانون حظر شرب الخمر','📕'],['1YvuHUb-rrYcC8dUOJOXq6jIb2cEWDpeS','قانون حقوق الاشخاص ذوي الاعاقة','♿'],['1Vm94pYTOciwMUU7UzgNdKrTS6de1d62x','قانون حقوق الملكية الفكرية','💡'],
['1kp80gikmhlbi-Yufp0-heEdeyBEaEnlC','قانون حماية البيئة','🌿'],['1EiCt4SnrscUfzGHnrJGKxVI-RTcOLYc1','قانون حماية المؤلف','©️'],['1F_oLYuR6G61RRdJWSJLnt1Y84oNM32B4','قانون حماية المستهلك','🛒'],
['1Km3W8HpR6ckZ2uuDB15DgvXvGtpTqW51','قانون رعاية المسنين','🧓'],['1U8yRx11z9LUFd5BiwY1jYk4R7Tr5r_1c','قانون سوق رأس المال','📈'],['1W-lKNWAqveZ4BNBNcHls24CL1duvQass','قانون شركات قطاع الاعمال العام','🏢'],
['1swg6uAi9mdnEJd0OVfSX3qPGNpX2WgYE','قانون فى شأن التحكيم فى المواد المدنية والتجارية','💼'],['1qLdZuU6QRVvIx9H_ScYDE1_kUFRasaav','قانون مكافحة الدعارة','📕'],['1UIsA6hpScS3MNI0dhzYdHaq0hejSyMke','قواعد و اجراءات في شأن التصرف فى املاك الدولة الخاصة','🏛️'],
['1tjwzWgsysPzuxdVUxswT58K9AivA5SQw','قوانين 2020','📜'],['1Dt27Hv3A7BsisEyMXVTTTBQAmtRS_L6K','قوانين التجارة','💼'],['1Q5fvdYAAN4Jd7rCYBIfYmEesPL-soXbl','قوانين الجمارك','🛃'],
['12xTVclUsl4V-eUzw5zGmBfWs8aT-3hHG','قوانين السجل التجارى','💼'],['1ZhqaKVrIbTtz94RIbrKduxhTVOsiUyN5','قوانين الشركات','🏢'],['1rOwwb5xA2pPqXAHg2gS4IFyo_ZCBJBG2','قوانين الصيدلة','💊'],
['1x5wjMfgo_G5soOX_K3aWdlFHIHXcp9dv','قوانين الضرائب','🧮'],['1m8YD13qr-ifSSJkokeR1pXNutjIm3I5o','قوانين الطرق','🛣️'],['1vv6lRwefxlN10nCWZGNdmdxcp_g3o_pb','قوانين المواريث','⚖️'],
['155dng6asOqA4R55kBjOyMU3sye8PLxCk','كافة القرارات الوزاريه بشان الاستيراد والتصدير','🛃'],['1sBGHJIr5_L3LOHKif5TFVLeaKiDFKvRQ','لائحة القمسيونات الطبية','🏥'],['16NT33BooPPNwNmmTYBI6Fn_9ddvBeaiG','مجلس الدولة','🏛️'],
['1rqFKg0RZ1W-aT6fydYv0sc1GxquWaC_8','مشروع الدستور','📖'],['1eatSIcYqrd1dI_4jSAO6r3PlqCacJGUh','نص دستور جمهورية مصر العربية','📖'],['1icJFCWXmADoXLKm1zSng7sLRVOBBYLSY','هيئة الشرطة','🚔']]],
['الأحكام والمذكرات والدفوع',[
['1-kidEeHitPN6cd-GqfQiJZlvMsPurqqj','أحكام (نقض مدني وجنائي، إدارية عليا…)','⚖️'],['1-nDyRlpxwSUS8lOMDEZxYAI6iIJ1GSSG','مذكرات دفاع في جميع القضايا','🛡️'],['1-naQQzdAyANlj2M_AM77gyQbAEe5_Ad5','إجراءات الدعوى','📘']]],
['مراجع أخرى',[
['1-hIutb-D9IqQ6bWCrtHLwF2_8z8itYlm','موسوعات المدد والمواعيد القانونية','⏳'],['1-rxUJMK4vefGPUm541iNkfavuRCsNwwC','تعليم الأعمال الإدارية','🗂️'],['1zIMDBXtBOWvyNz3xNsoTyfaj2mmaNOGm','فن التعامل مع الإدارة','🤝'],['12ouQyXaYF3nKzk88Jh4PPti8iCMkF3_B','برامج وتطبيقات قانونية','💻'],
['1TEA-67dzOyKuoL910Nql-vucc25quK8W','كتب قانونية هامة','📚']]]
];
