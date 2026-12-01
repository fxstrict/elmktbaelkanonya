/* مكتبة الكتب والموسوعات والتشريعات: [اسم القسم، [[معرّف مجلد درايف، الاسم، أيقونة]...]]
   كل بطاقة تفتح محتوى المجلد داخل التطبيق كبطاقات كتب (مع مفتاح Drive API) أو تفتح المجلد في درايف بدونه. لإضافة قسم: أضف سطراً هنا. */
/* رسالة «فعّل الاتصال المباشر بدرايف» الصفراء مخفية مؤقتاً عن المستخدمين حتى يُعاد تنظيم الكتب والموسوعات.
   لإعادتها: اجعل LV_SHOW_SETUP_BANNER=true (لا حاجة لحذف أي كود). */
const LV_SHOW_SETUP_BANNER=false;
/* 1.31.6: أُلغيت بطاقتا «موسوعات القوانين — كل الفروع» و«أكواد القوانين المصرية — كل الفروع» (معرّفاهما موجودان في docs/UI_BATCH_1_31_6_REPORT_AR.md للتراجع). */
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
['13F9Q_XnevVXaAsJSh3MuI8syH5y-Qyn5','الصحافة','📰'],['14IwS6GIyBN1BKDvdvCAghaLZKsEMWfzK','العيب','📕'],['1JozljfRcnGPgDi-GSf4wvZLQEVh7pfkw','الخمر','📕'],['14NOEsjtKzFgU9vWv6BenP6mDGLDqSlFT','قانون الجمعيات والمؤسسات الأهلية (ق 84 لسنة 2002)','🤲']]],
['الأحكام والمذكرات والدفوع',[
['1-kidEeHitPN6cd-GqfQiJZlvMsPurqqj','أحكام (نقض مدني وجنائي، إدارية عليا…)','⚖️'],['1-nDyRlpxwSUS8lOMDEZxYAI6iIJ1GSSG','مذكرات دفاع في جميع القضايا','🛡️'],['1-naQQzdAyANlj2M_AM77gyQbAEe5_Ad5','إجراءات الدعوى','📘']]],
['مراجع أخرى',[
['1-hIutb-D9IqQ6bWCrtHLwF2_8z8itYlm','موسوعات المدد والمواعيد القانونية','⏳'],['1-rxUJMK4vefGPUm541iNkfavuRCsNwwC','تعليم الأعمال الإدارية','🗂️'],['1zIMDBXtBOWvyNz3xNsoTyfaj2mmaNOGm','فن التعامل مع الإدارة','🤝'],['12ouQyXaYF3nKzk88Jh4PPti8iCMkF3_B','برامج وتطبيقات قانونية','💻'],
['1-rWLG-7u7fEmUPUag7CropYZ-4tz8fvJ','صيغ — تصفح مباشر من درايف','📝'],['1-3uL6M5-04gvwn-G2luZXWIalMzb4UFx','المكتبة كاملة (كل الأقسام والكتب المتفرقة)','🗄️']]]
];
