// ======================== БАЗА ДАННЫХ АНИМЕ ========================
const animeDatabase = [
    {
        id: 1, title: "Re:Zero - Сезон 1", genre: "драма, триллер, фэнтези, исэкай, психологическое, путешествие во времени", year: 2016,
        posterImg: "https://media.kg-portal.ru/anime/r/rezero/production/rezero_3.jpg", posterEmoji: "🎭",
        gifUrl: "https://media1.tenor.com/m/BInpCjsl15gAAAAC/re-zero.gif",
        description: "Субару Нацуки — обычный парень, который внезапно оказывается в фэнтезийном мире. Получив способность «Возвращение смерти», он пытается защитить тех, кого полюбил, ценой бесконечных страданий.",
        episodes: [
            { number: 1, title: "Конец начала и начало конца", videoUrl: "https://drive.google.com/file/d/1IGdvpBF3mknIMOBGLsEQuQPbEwwupYRd" },
            { number: 2, title: "Восоединение с ведьмой", videoUrl: "https://drive.google.com/file/d/1YiZ7b5oZxwA2zcEr_ccbDsc-lT1RijrY" },
            { number: 3, title: "Жизнь с нуля в альтернативном мире", videoUrl: "https://drive.google.com/file/d/10mf66op_BhzR7Gpf1X_iWsureNLu5yOo" },
            { number: 4, title: "Гармония в поместье Розвалия", videoUrl: "https://drive.google.com/file/d/1nZcrIkfHjYxASfPYu97ODjAzd6_PGmOm" },
            { number: 5, title: "Обещанное утро все так же далеко", videoUrl: "https://drive.google.com/file/d/1JMgcS14X0vih_r1lemhtk8CVCyyasX8g" },
            { number: 6, title: "Лязг цепей", videoUrl: "https://drive.google.com/file/d/1jRtDy0BNHF2vtJ08icxu66dGoj7nk2sb" },
            { number: 7, title: "Рестарт Нацуки Субару", videoUrl: "https://drive.google.com/file/d/1jBsk488L8bdN8_EAHoOcNDqCg4phfAN6" },
            { number: 8, title: "Я плакал рыдал и в конце концов перестал", videoUrl: "https://drive.google.com/file/d/1SYHT3jbHooMJlESPJ6cz-to4C6nZWFuh" },
            { number: 9, title: "Суть мужества", videoUrl: "https://drive.google.com/file/d/1lbXf_DPBUC2OOq3Lc4YkXtHzD5kgAjgJ" },
            { number: 10, title: "Фанатичные методы демона", videoUrl: "https://drive.google.com/file/d/1D6JM6qPdfxCTy28eJVuTIf9DBIDWFWcw" },
            { number: 11, title: "Рем", videoUrl: "https://drive.google.com/file/d/1RzAHj4JpN668D4MCDS7tMs2xDPFmw8z3" },
            { number: 12, title: "Возвращение в столицу", videoUrl: "https://drive.google.com/file/d/1FCrc8r0CtPlQMTnH0-34ZGVHWZiis0Zj" },
            { number: 13, title: "Самопровозглашенный рыцарь Нацуки Субару", videoUrl: "https://drive.google.com/file/d/1MeQtW6y-cFoKGNtQfNeMMvxriICXh9YZ" },
            { number: 14, title: "Недуг зовущийся отчаянием", videoUrl: "https://drive.google.com/file/d/1Pq5jcrHrgONBOp2LPHJdKX_fVi019e2s" },
            { number: 15, title: "За гранью безумия", videoUrl: "https://drive.google.com/file/d/1TcZTVggxzv8rDPuPjsalUwO4iiK4-GW_" },
            { number: 16, title: "Жадный как свинья", videoUrl: "https://drive.google.com/file/d/1guOsBrHjlAeF4ls9wT8UxYN62G8HjSxa" },
            { number: 17, title: "Несусветный позор", videoUrl: "https://drive.google.com/file/d/1Y_2IKak8q7OquR1au5rqaeQHjiBht3G7" },
            { number: 18, title: "С нуля", videoUrl: "https://drive.google.com/file/d/1NtmnWjCvAEO3MF-D6RpDDxHjqHA4w8YK" },
            { number: 19, title: "Сражение с Белым Китом", videoUrl: "https://drive.google.com/file/d/1VCN4WJSHA7iMmJub8_gXF4Iz3_hVU8KL" },
            { number: 20, title: "Вильгельм ван Астрея", videoUrl: "https://drive.google.com/file/d/1t03BDbF5MeN_MqSaBuvBGAJZ0WeyIMDs" },
            { number: 21, title: "Пари что не поддается отчаянию", videoUrl: "https://drive.google.com/file/d/1tRJyD42geu70pWXKjpuKbJkfpFZSieg5" },
            { number: 22, title: "Вспышки лени", videoUrl: "https://drive.google.com/file/d/1wKM66M9wpgb_fs7BbuKt8kXgpvYE7_Kn" },
            { number: 23, title: "Гнусная лень", videoUrl: "https://drive.google.com/file/d/1_g07hMBJrt-AczMBOhNq-b4svM2X7shm" },
            { number: 24, title: "Самопровозглашенный Рыцарь и Ценнейший Рыцарь", videoUrl: "https://drive.google.com/file/d/1AUvsn3AOtFtcRpC8BJk-twej78yZgr2j" },
            { number: 25, title: "Вот и вся история", videoUrl: "https://drive.google.com/file/d/1x_3fHrW5YODC8YKZ1bY97woZqb70ppMN" }
        ]
    },
    {
        id: 2, title: "Re:Zero - ФИЛЬМ 1", genre: "приключения, романтика, фентези", year: 2018,
        posterImg: "https://miraianime.net/wp-content/uploads/ReZero-kara-Hajimeru-Isekai-Seikatsu-Memory-Snow-5-768x1095.jpg", posterEmoji: "🎞️",
        gifUrl: "https://media1.tenor.com/m/ot_gFk4DnpAAAAAd/rem-dance.gif",
        description: "OVA о первой встрече Субару и Эмилии.",
        episodes: [{ number: 1, title: "Снежные воспоминания", videoUrl: "https://drive.google.com/file/d/1JZyb4shP3NKyR-SXmu3dPJgJ1p6mpi84" }]
    },
    {
        id: 3, title: "Re:Zero - ФИЛЬМ 2", genre: "приключения, романтика, фэнтези, исэкай", year: 2019,
        posterImg: "https://resizer.mail.ru/p/1fd61f44-8209-5da0-9939-7becaa7c7b39/AQACqm_S4Bgd6lzveX_oDDCo1K7nx95YcrTOcG8Y-wBzK6A8IwaLiNpdafxKcLs7CqUd2j2leSlpidSo9wqD8AY5NAw.webp", posterEmoji: "🎭",
        gifUrl: "https://media1.tenor.com/m/ot_gFk4DnpAAAAAd/rem-dance.gif",
        description: "Вторая часть OVA о Рам и Рем.",
        episodes: [{ number: 1, title: "Узы льда", videoUrl: "https://drive.google.com/file/d/1LuggXlQg_J5wZQEYbzt-seETxzsNvlGV" }]
    },
    {
        id: 4, title: "Re:Zero - Сезон 2 Часть 1", genre: "драма, триллер, фэнтези, исэкай, психологическое, путешествие во времени", year: 2020,
        posterImg: "https://avatars.mds.yandex.net/i?id=8e079fb0e4ee499b07aa6947f5c9a8c8_l-5485045-images-thumbs&n=13", posterEmoji: "🌪️",
        gifUrl: "https://media1.tenor.com/m/0tk2sgn7ak4AAAAC/re-zero-echidna.gif",
        description: "Во втором сезоне Субару сталкивается с испытаниями в убежище ведьмы. Тайны прошлого и новые союзники помогают ему бороться с отчаянием.",
        episodes: [
            { number: 1, title: "Разные клятвы", videoUrl: "https://drive.google.com/file/d/1JxfVTDmkjl2TGw4ZvboKWFJ1_ZtXAo7N" },
            { number: 2, title: "Новое место", videoUrl: "https://drive.google.com/file/d/1OaJEEzX29DjYMFAuCNTHvroGzZTO3hE0" },
            { number: 3, title: "Долгожданная встреча", videoUrl: "https://drive.google.com/file/d/1XO-lxY6rEc0ZVh86YRbGIQaAaDLpGqiN" },
            { number: 4, title: "Родитель и Дитя", videoUrl: "https://drive.google.com/file/d/1OZOlfj1jrP_ea6H7IC0X1tiOpK_1enrA" },
            { number: 5, title: "Первый шаг долгого путешествия", videoUrl: "https://drive.google.com/file/d/1NobAnyrbcFXc-4n-PT2P5_751F_I0Jr0" },
            { number: 6, title: "Евангелие девочки", videoUrl: "https://drive.google.com/file/d/1ZaMM9duIAL1UOY4c0NthC29vtKlrPAEV" },
            { number: 7, title: "Друг", videoUrl: "https://drive.google.com/file/d/1wdZpWkSGhlQD4XK3D6oGo8dwiW1_WyvL" },
            { number: 8, title: "Цена жизни", videoUrl: "https://drive.google.com/file/d/14w4fbs6vFbbtFvCZ9pYrCj4OkXTxyz19" },
            { number: 9, title: "Люблю, люблю, люблю, люблю тебя", videoUrl: "https://drive.google.com/file/d/1vqVwbsi8WbCbxyW6Tqp4jJcmbKhTn353" },
            { number: 10, title: "Я уже видел ад", videoUrl: "https://drive.google.com/file/d/1aAvLMYP9h1vVyzZdnWezhlp0TDqSTItH" },
            { number: 11, title: "Вкус смерти", videoUrl: "https://drive.google.com/file/d/1LlEKMFU_1uhsjBzI6SjjpBPZTJRCgoQT" },
            { number: 12, title: "Чаепитие Ведьм", videoUrl: "https://drive.google.com/file/d/1oGNwl0T2PZ4LVUX7UWwKMIs41Ct4IdOy" },
            { number: 13, title: "Звук заставляющий реветь", videoUrl: "https://drive.google.com/file/d/1gJCSOCiRqozfh5n_QnCwdLFhvs1oc_5C" }
        ]
    },
    {
        id: 5, title: "Re:Zero - Сезон 2 Часть 2", genre: "драма, триллер, фэнтези, исэкай, психологическое, путешествие во времени", year: 2021,
        posterImg: "https://avatars.mds.yandex.net/i?id=df0020dca9e6bf0c4d81ec8d8071475a_l-9844469-images-thumbs&n=13", posterEmoji: "❄️",
        gifUrl: "https://media1.tenor.com/m/BLCzvUWl4hwAAAAC/echidna-re-zero-re-zero.gif",
        description: "Во втором сезоне Субару сталкивается с испытаниями в убежище ведьмы. Тайны прошлого и новые союзники помогают ему бороться с отчаянием.",
        episodes: [
            { number: 1, title: "Бесхитростное пари", videoUrl: "https://drive.google.com/file/d/1LV_szrNYN7Or6rLko1m44_zRL5zVlRED" },
            { number: 2, title: "Отто Сувен/Причина верить", videoUrl: "https://drive.google.com/file/d/1hVirRuc09oywVIr-voYjJQvtZwN1HERg" },
            { number: 3, title: "Квейновский камень одному не поднять", videoUrl: "https://drive.google.com/file/d/1yFaQgqb8VZaB3rKInB_hih3v-PPP9bM9" },
            { number: 4, title: "Путешествие по воспоминаниям", videoUrl: "https://drive.google.com/file/d/1oJ0g7aW6WM_Fh-_HAIxya5wmtKhm2KY1" },
            { number: 5, title: "День когда смеялся Альфа Ориона", videoUrl: "https://drive.google.com/file/d/1ATtmiwepX96snJjLYwt5CdhFQYqYPNQs" },
            { number: 6, title: "Лес Элиор навечно застывший во льду", videoUrl: "https://drive.google.com/file/d/1CM10WcVPZu-bBViyyj2MwzGarY759pd_" },
            { number: 7, title: "Начало Святилища и краха", videoUrl: "https://drive.google.com/file/d/1PE3zKrObztURO2QZChPPgUAnCgQwp-xd" },
            { number: 8, title: "Ревущее восоединение", videoUrl: "https://drive.google.com/file/d/1g1W63W6dbo1SdP02drzf9geURcgP6Ji1" },
            { number: 9, title: "Счастье в отражении на водной глади", videoUrl: "https://drive.google.com/file/d/1gMWska868vsgbKRHLCc4IeJebu5v92s3" },
            { number: 10, title: "Люблю до крови и самого нутра", videoUrl: "https://drive.google.com/file/d/1XYQLapmzsup_bt1iuZx_5jQVvx9-h9vx" },
            { number: 11, title: "Выбери меня", videoUrl: "https://drive.google.com/file/d/1VQaa6Mk0S2CTdJd67nrkgwGX_DMWvbkj" },
            { number: 12, title: "Неуклюжие шаги под луной", videoUrl: "https://drive.google.com/file/d/17UAHCMM756SAF_bDgO9xMNE7CTYtd5j0" }
        ]
    },
    {
        id: 6, title: "Re:Zero. Перерыв с нуля", genre: "комедия", year: 2016,
        posterImg: "https://avatars.mds.yandex.net/i?id=c4c62e268864a6d8b8182385188a25c9_l-13013137-images-thumbs&n=13&n=13&w=230&h=290", posterEmoji: "❄️",
        gifUrl: "https://media1.tenor.com/m/7dO81iDW-NQAAAAC/reloaded-nonoc.gif",
        description: "короткий сериал комейдиных роликов с тиби-версиями персонажей из аниме Re:Zero. Жизнь с нуля в альтернативном мире",
        episodes: [
            { number: 1, title: "", videoUrl: "https://drive.google.com/file/d/1G9Ibh5Tnhl5Uc9ALRabq5hNTa13M4Vak" },
            { number: 2, title: "", videoUrl: "https://drive.google.com/file/d/1cVoJqiQz4NgcievrzQDABo8r0zQX6EKC" },
            { number: 3, title: "", videoUrl: "https://drive.google.com/file/d/1rUWKmBZCWiuvAHc5UFBuCvwYDzkAkknj" },
            { number: 4, title: "", videoUrl: "https://drive.google.com/file/d/1rrAb_QdoPA_808bCMcBXAOuYPURoXIEG" },
            { number: 5, title: "", videoUrl: "https://drive.google.com/file/d/1L5LzUlBqbRGRyXqykXMCsfLXPmOHcbm7" },
            { number: 6, title: "", videoUrl: "https://drive.google.com/file/d/1ox90qn5hVxums9vXa1ghgLcqb12docgG" },
            { number: 7, title: "", videoUrl: "https://drive.google.com/file/d/1eCe6Yz7CDxLyFRgJcemEanHQtaEzpcM0" },
            { number: 8, title: "", videoUrl: "https://drive.google.com/file/d/1XDzuoo654pXnm0eKx0dVTn6sTdpS4C2t" },
            { number: 9, title: "", videoUrl: "https://drive.google.com/file/d/1YeE7CvhpI31VRo-BJTIRJ-JFxgZfj0OJ" },
            { number: 10, title: "", videoUrl: "https://drive.google.com/file/d/1XXUulFSSWgFzzxFl1LdQh2EafqR5yLIZ" },
            { number: 11, title: "", videoUrl: "https://drive.google.com/file/d/1WEvVR6zAsrOf1A4o7ujaAy0ohvB1UwhR" }
        ]
    },
    {
        id: 7, title: "Re:Zero. Перерыв с нуля 2", genre: "комедия", year: 2020,
        posterImg: "https://avatars.mds.yandex.net/i?id=05dfb94edd0c099ce5df0fdd825f0120_l-5869166-images-thumbs&n=13&n=13&w=230&h=230", posterEmoji: "❄️",
        gifUrl: "https://media.tenor.com/bsCVomxWcG8AAAAM/rem.gif",
        description: "Продолжение мини-аниме Re:Zero. Перерыв с нуля. Комейдиные местами драмматичные роликки выходившие на официальном кмнале KADOKAWA и дополняющие серии основного сериала Re:Zero. Жизнь с нуля в альтернативном мире с нуля 2 с персонажами в тиби-стиле",
        episodes: [
            { number: 1, title: "", videoUrl: "https://drive.google.com/file/d/1KFmIGDNNBt7-SIZUmqmZLAVzOJcjdtrN" },
            { number: 2, title: "", videoUrl: "https://drive.google.com/file/d/1_XVKWEHuNHDpe1GdZ0L_j4Fuz_GyW0_2" },
            { number: 3, title: "", videoUrl: "https://drive.google.com/file/d/1wJI1XXSn1vbTfI3ptnBOvwG9Ey_WW-lg" },
            { number: 4, title: "", videoUrl: "https://drive.google.com/file/d/1O1OEHRWV_78fbvwXU3udjTMIxw1ZPAmo" },
            { number: 5, title: "", videoUrl: "https://drive.google.com/file/d/1TxOxpBOslwDaTjCdiHWYiWZ5fPF_ceds" },
            { number: 6, title: "", videoUrl: "https://drive.google.com/file/d/1Cd2gCO3BbecVGUahl3CvHpjrH006-Z9u" },
            { number: 7, title: "", videoUrl: "https://drive.google.com/file/d/1TA6Aj2kibSAo1mXc8CsdyGfEXrSLIkYf" },
            { number: 8, title: "", videoUrl: "https://drive.google.com/file/d/1GlUW0WoSHecqSN2qeEzn9fGZNoR2Lq-D" },
            { number: 9, title: "", videoUrl: "https://drive.google.com/file/d/185WBRcrwcCZreqqz-0jLe3-QsIotqYsE" },
            { number: 10, title: "", videoUrl: "https://drive.google.com/file/d/1nsWA5iuGjXhKv8Mx2zpgswtdrKT-325L" },
            { number: 11, title: "", videoUrl: "https://drive.google.com/file/d/1jDQAr01aeRt_441f0UDAbmH1adKTZFPK" },
            { number: 12, title: "", videoUrl: "https://drive.google.com/file/d/1aRPIEJSQdSpKdOizPOm1uMFTqAolrSt3" },
            { number: 13, title: "", videoUrl: "https://drive.google.com/file/d/1n6mnWkr3QZCyDeA5uUW9aS3q1qlKNUsS" },
            { number: 14, title: "", videoUrl: "https://drive.google.com/file/d/1NW4f92tIvmugr2FWnIak3ixXqFPDrQTR" },
            { number: 15, title: "", videoUrl: "https://drive.google.com/file/d/1PZ3qSmibRqlHk4oy1ClzrZdnkpD9ABTf" },
            { number: 16, title: "", videoUrl: "https://drive.google.com/file/d/1dOQbolesw3lzszM7H8QIjTe7gcaL1jWi" },
            { number: 17, title: "", videoUrl: "https://drive.google.com/file/d/1SY0uWJPMr6pK3psmtDeOiptWLkpwg6Mm" },
            { number: 18, title: "", videoUrl: "https://drive.google.com/file/d/1RU87f85p68QRZIcHALs8uVB0gDVrmGW0" },
            { number: 19, title: "", videoUrl: "https://drive.google.com/file/d/1thS8icYWctFVxXw1qGK4HMhKQ7gYLxbO" },
            { number: 20, title: "", videoUrl: "https://drive.google.com/file/d/1uF2BXgnWbwaAP8kw55xXlP63PhcrJ0Ti" },
            { number: 21, title: "", videoUrl: "https://drive.google.com/file/d/1b9r6amyDUpd6AW6ZcAqpEHE3sUQpmqfs" },
            { number: 22, title: "", videoUrl: "https://drive.google.com/file/d/1_hh9-xYiVjU17bc9_AeEi7dksRY2POZ3" },
            { number: 23, title: "", videoUrl: "https://drive.google.com/file/d/1YGWv2hRbx_MwQJWlXJavKJ8-WbZf7EVy" },
            { number: 24, title: "", videoUrl: "https://drive.google.com/file/d/1AEcsMt4j0bKrHpTXgIo4dyBEDlUhBPdW" },
            { number: 25, title: "", videoUrl: "https://drive.google.com/file/d/1vmDyXnF7n0Ud3qIMacnOGslW7NI_WYvd" }
        ]
    },
    {
        id: 8, title: "Re:Zero. Перерыв с нуля 3", genre: "комедия", year: 2024,
        posterImg: "https://avatars.mds.yandex.net/i?id=3ea982f5fa8ba7d320bb475d45ef64c2_l-6228727-images-thumbs&n=13", posterEmoji: "❄️",
        gifUrl: "https://media1.tenor.com/m/oxbgPtchnH0AAAAC/subaru-re-zero-kill-yourself.gif",
        description: "Продолжение мини-аниме Re:Zero. Перерыв с нуля. Комейдиные местами драмматичные роликки выходившие на официальном кмнале KADOKAWA и дополняющие серии основного сериала Re:Zero. Жизнь с нуля в альтернативном мире с нуля 3 с персонажами в тиби-стиле",
        episodes: [
            { number: 1, title: "", videoUrl: "https://drive.google.com/file/d/1NHqRVEYGi3-1NG88ilw0FQHdjLyIckdU" },
            { number: 2, title: "", videoUrl: "https://drive.google.com/file/d/1i-AvragEI5ACfx9KyRQ6iLXKK2ZKPT1Q" },
            { number: 3, title: "", videoUrl: "https://drive.google.com/file/d/1xL5YfKfraXbElacywOoQJ90x1WygWpY7" },
            { number: 4, title: "", videoUrl: "https://drive.google.com/file/d/1NRnjEibOEq6rZ6Nwy8puf-XKlQnTkqXJ" },
            { number: 5, title: "", videoUrl: "https://drive.google.com/file/d/1Qg2PMYzeybBKUMXKXKAXZkebPARDJajB" },
            { number: 6, title: "", videoUrl: "https://drive.google.com/file/d/1VHbxJtKwpP85__B_hhqrLIdfxdFlFjiW" },
            { number: 7, title: "", videoUrl: "https://drive.google.com/file/d/1Qz1yvZaG1UkD_WgLjrpnoN4FldQfniUs" },
            { number: 8, title: "", videoUrl: "https://drive.google.com/file/d/1uXpmFcInAAvUNhL7wIhRX7qJRE7ea1Nk" },
            { number: 9, title: "", videoUrl: "https://drive.google.com/file/d/1xH4MgZxM_D5ELKxHOrStdkCFGGXRSw_r" },
            { number: 10, title: "", videoUrl: "https://drive.google.com/file/d/1rDx6Az54LQx5SUjN7BEluBPpIAf0vS7K" },
            { number: 11, title: "", videoUrl: "https://drive.google.com/file/d/1_kgSblF0EhgaV2_OEqUFyrpZwDg6ljyF" },
            { number: 12, title: "", videoUrl: "https://drive.google.com/file/d/1jShVtC7F2ebNl3_daTfzHxcQbAZ-17Sf" },
            { number: 13, title: "", videoUrl: "https://drive.google.com/file/d/1I1lGUW3v93ywBdJnn3sCWCksRgTP3Isl" },
            { number: 14, title: "", videoUrl: "https://drive.google.com/file/d/1lOr5KI2QR0teivGkRLbTU4jHhHVK5TaJ" },
            { number: 15, title: "", videoUrl: "https://drive.google.com/file/d/1Q59Vhq-1e8s3e9-2yYZ-7_aFY2YxKFNw" },
            { number: 16, title: "", videoUrl: "https://drive.google.com/file/d/1Fpr25lnuwXZZcyPoGDvTIUFSKcLF6jRM" }
        ]
    },
    {
        id: 9, title: "Re:Zero - Сезон 3", genre: "драма, триллер, фэнтези, исэкай, психологическое, путешествие во времени", year: 2024,
        posterImg: "https://lain.bgm.tv/pic/cover/l/2e/d7/510728_P22GO.jpg", posterEmoji: "❄",
        gifUrl: "https://media1.tenor.com/m/jkif9mxDwjgAAAAC/capella-emerada-lugunica-capella.gif",
        description: "Финальная битва за будущее всех, кто дорог Субару. Самая эмоциональная часть истории Битвы за Пристеллу.",
        episodes: [
            { number: 1, title: "Театрализированное злодейство", videoUrl: "https://drive.google.com/file/d/1rx-ciNtsUZ9AwEjjQI8ZiFLRdY9DyjIK" },
            { number: 2, title: "Финал во льду и пламени", videoUrl: "https://drive.google.com/file/d/1raozTB33xX5iQqsfG3TkebXoRAJpmsOm" },
            { number: 3, title: "Прекрасный тигр", videoUrl: "https://drive.google.com/file/d/1hT4iZmzqwkqxwKzZJbNxCmOVBDCDchEO" },
            { number: 4, title: "План освобождения городской управы", videoUrl: "https://drive.google.com/file/d/1lc4k0F6aFw8TvEJoIh40QInveygu8Ycm" },
            { number: 5, title: "Мутные воды", videoUrl: "https://drive.google.com/file/d/15oZnsMPCkoqdvc32xnsDHw4Y-YWwIyWT" },
            { number: 6, title: "Рыцарские условия", videoUrl: "https://drive.google.com/file/d/1zNOIADVJKAMaBBptyy9z2lZSf1AQjmtK" },
            { number: 7, title: "Самый новый и самый старый герой", videoUrl: "https://drive.google.com/file/d/1Uccm8G-WxKOutHam8ddkACnQ5RrB4g7W" },
            { number: 8, title: "Тот кого однажды полюблю", videoUrl: "https://drive.google.com/file/d/1RLRC2qYBJaxl4WHMjaYsDlt-6GIurH_j" },
            { number: 9, title: "Город в пылу сражений", videoUrl: "https://drive.google.com/file/d/1HWS72cp5iSgsZbme4XKUlVIooSH2MYlb" },
            { number: 10, title: "Способ одолеть Алчность", videoUrl: "https://drive.google.com/file/d/1L2_KwDLtfBOMc-mzUnD6blqgTt6H-C2N" },
            { number: 11, title: "Лилиана Маскарад", videoUrl: "https://drive.google.com/file/d/1PtYmCzwn6raytRuUZ6iebeqAEh6j-w64" },
            { number: 12, title: "Регулус Корнилас", videoUrl: "https://drive.google.com/file/d/16yYcmJ7y0q4csi4Gfb6F6c2NjJsLPPpj" },
            { number: 13, title: "Воинский почет", videoUrl: "https://drive.google.com/file/d/1sfQU12qiVSIzu76oPw6kSXBYN24iRLUY" },
            { number: 14, title: "Терезия ван Астрея", videoUrl: "https://drive.google.com/file/d/1ZklWmRJH5KAL75ouWSq5rMl_p6sbJwu9" },
            { number: 15, title: "Омерзительный банкет", videoUrl: "https://drive.google.com/file/d/1qXJ6RmbOFGHaNoRKLYwJXkKrOlw5LD-p" },
            { number: 16, title: "Итоги битвы за Пристеллу", videoUrl: "https://drive.google.com/file/d/1I46jRV9QXEgcHSo_Gc7LgZHKKkeF6CPc" }
        ]
    },
    {
        id: 10, title: "Re:Zero - Сезон 4", genre: "драма, триллер, фэнтези, исэкай, психологическое, путешествие во времени", year: 2026,
        posterImg: "https://comicbook.com/wp-content/uploads/sites/4/2026/03/ReZero-Season-4-Anime-Poster.jpg?resize=1085", posterEmoji: "⛄",
        gifUrl: "https://media.tenor.com/wBzXX1bly3sAAAAM/subaru-natsuki-subaru.gif",
        description: "В поисках ответа на свои вопросы, Субару узнает о существовании Сторожевой башни Плеяды, которая находится за пределами освоенных земель. В этой башне работает хранитель Шауль, обладающий знаниями, способными пролить свет на многие тайны. Этот путь полон испытаний. Любая ошибка может стать фатальной. Чтобы защититься от опасностей, Субару понимает, что только вместе со своими спутниками они смогут преодолеть все трудности и достичь Сторожевой башни.",
        episodes: [
            { number: 1, title: "Почему я беру тебя с собой", videoUrl: "https://drive.google.com/file/d/1pSNyFKA0IS1OWjbZ5DcML-5J_xCFMgBJ" },
            { number: 2, title: "Преодолеть «песочное время»", videoUrl: "https://drive.google.com/file/d/1JUQKu9RrECcZny0Kv9d9bugpJUILZ4n1" },
            { number: 3, title: "Страж Сторожевой башни", videoUrl: "https://drive.google.com/file/d/1YYJCW1AMrBHEPVOyUnM6mSamPrdQ3WyH" },
            { number: 4, title: "Белый небесный астеризм", videoUrl: "https://drive.google.com/file/d/1K9dftNn5sJ4CquDerrGzcZ0nUI5xZhA8" },
            { number: 5, title: "Махатель палкой", videoUrl: "https://drive.google.com/file/d/1O3ZyRu0KiuS8hqNQZ7LVHViAxuog-bs6" },
            { number: 6, title: "Юлиус Юклиус", videoUrl: "https://drive.google.com/file/d/1JDdaomsgEZRW6ehpM4OGM9qhoWv7Ui0c" },
            { number: 7, title: "Выйдя из круглосуточного магазина, я увидел удивительный мир", videoUrl: "https://drive.google.com/file/d/1vZZRDwNUuAa_w6LqHr_TXmPGX3x30z4k" },
            { number: 8, title: "Болезнь под названием отчаяние / За гранью безумия", videoUrl: "https://drive.google.com/file/d/1rImPuMBpWQQhSTyS6VREJ89cVa211vAz" },
            { number: 9, title: "Обломки", videoUrl: "https://drive.google.com/file/d/1t4TSuxb7cjcw3VMhxqUu5vf4mReUSjPK" },
            { number: 10, title: "Убийство становиться привычкой", videoUrl: "https://drive.google.com/file/d/18LSyhyuqnj405-9eZHTIQLclGlopfFvm" },
            { number: 11, title: "Башня живых", videoUrl: "https://drive.google.com/file/d/1Wfkycul0ai7oYdTBF9bT8v3a7-dGJ0wQ" },
            { number: 12, title: "Разговоры о будущем", videoUrl: "https://drive.google.com/file/d/1mIgbJehgL_eu9GKUFoXBL6KDsH5CTGf-" },
            { number: 13, title: "Вставай", videoUrl: "https://drive.google.com/file/d/12za6LXnn5t2-XUdgs_uiTu9lV7bBAp7d" },
            { number: 14, title: "?", videoUrl: "" },
            { number: 15, title: "?", videoUrl: "" },
            { number: 16, title: "?", videoUrl: "" },
            { number: 17, title: "?", videoUrl: "" },
            { number: 18, title: "?", videoUrl: "" },
            { number: 19, title: "?", videoUrl: "" }
        ]
    }
];

// ======================== ДОСТИЖЕНИЯ ========================
const achievementsDB = [
    { id: 'first_death', title: 'Первый Возврат', desc: 'Испытать Возвращение смерти в первый раз.', icon: '💀', check: (stats) => stats.deaths >= 1 },
    { id: 'ten_deaths', title: 'Страдания Субару', desc: 'Пережить 10 возвратов смерти. Боль становится привычной.', icon: '😫', check: (stats) => stats.deaths >= 10 },
    { id: 'hundred_deaths', title: 'Благословение Ведьмы', desc: 'Пережить 100 возвратов смерти. Ты истинный Рыцарь.', icon: '👑', check: (stats) => stats.deaths >= 100 },
    { id: 'explorer', title: 'Путешественник по Аркам', desc: 'Начать просмотр 5 разных аниме или сезонов.', icon: '🗺️', check: (stats) => (stats.uniqueAnime || []).length >= 5 },
    { id: 'time_loop', title: 'Петля Времени', desc: 'Пересмотреть одну и ту же серию дважды в течение 7 дней.', icon: '⏳', check: (stats) => stats.hasTimeLoop === true },
    { id: 'logo_secret', title: 'Доверие Эмилии', desc: 'Нажать на логотип 5 раз. «Я верю в тебя».', icon: '💜', check: (stats) => (stats.logoClicks || 0) >= 5 },
    { id: 'first_opening', title: 'Мелодия Розвалия', desc: 'Впервые послушать опенинг в музыкальном плеере.', icon: '🎵', check: (stats) => (stats.openingsListened || []).length >= 1 },
    { id: 'three_openings', title: 'Коллекционер Мелодий', desc: 'Послушать 3 разных опенинга в плеере.', icon: '🎶', check: (stats) => (stats.openingsListened || []).length >= 3 },
    { id: 'reset_at_100', title: 'Сброс Петли', desc: 'Сбросить счётчик смертей, когда их число достигло 100.', icon: '🔄', check: (stats) => stats.resetAtHundred === true },
    { id: 'first_visit', title: 'Новичок в этом мире', desc: 'Впервые открыть сайт Re:Zero.', icon: '🌱', check: (stats) => stats.firstVisitBonusGiven === true },
    { id: 'first_card_click', title: 'Первый шаг', desc: 'Кликнуть по карточке любого сезона.', icon: '👣', check: (stats) => stats.firstCardClick === true },
    { id: 'open_achievements', title: 'Книгочей', desc: 'Открыть Книгу Мудрости (достижения).', icon: '📖', check: (stats) => stats.achievementsOpened === true },
    { id: 'fast_deaths', title: 'Смертельный номер', desc: 'Набрать 5 смертей за первые 5 минут после регистрации.', icon: '⏱️', check: (stats) => stats.fastDeaths === true },
    { id: 'daily_3', title: 'Хранитель времени', desc: 'Получить ежедневный бонус 3 дня подряд.', icon: '⏰', check: (stats) => (stats.dailyStreak || 0) >= 3 },
    { id: 'watcher_50', title: 'Смотритель', desc: 'Просмотреть 50 серий.', icon: '📺', check: (stats) => (stats.totalEpisodesWatched || 0) >= 50 },
    { id: 'watcher_100', title: 'Странник', desc: 'Просмотреть 100 серий.', icon: '🌍', check: (stats) => (stats.totalEpisodesWatched || 0) >= 100 },
    { id: 'watcher_200', title: 'Легенда', desc: 'Просмотреть 200 серий.', icon: '🏆', check: (stats) => (stats.totalEpisodesWatched || 0) >= 200 },
    { id: 'secret_rem', title: 'Любовь Рем', desc: 'Ввести секретный код "rem".', icon: '💙', check: (stats) => stats.secretRem === true },
    { id: 'secret_witch', title: 'Ведьма зависти', desc: 'Ввести секретный код "witch".', icon: '🕯️', check: (stats) => stats.secretWitch === true }
];

// ======================== РАБОТА С LOCALSTORAGE ========================
function getStats() {
    const raw = localStorage.getItem('rezeroStats');
    if (!raw) return { 
        deaths: 0, uniqueAnime: [], watchHistory: {}, logoClicks: 0, unlocked: [], openingsListened: [], resetAtHundred: false,
        firstVisitBonusGiven: false, firstCardClick: false, achievementsOpened: false, fastDeaths: false, fastDeathsStartTime: null,
        logoTipShown: false, totalEpisodesWatched: 0, dailyLastClaim: null, dailyStreak: 0, secretRem: false, secretWitch: false,
        lastWatchedAnime: null, lastWatchedEpisode: null,
        weeklyOpenings: [], weeklyAchievements: [], achievementUnlockDates: {},
        avatar: null,
    };
    const stats = JSON.parse(raw);
    if (!stats.achievementUnlockDates) stats.achievementUnlockDates = {};
    if (!stats.weeklyOpenings) stats.weeklyOpenings = [];
    if (!stats.weeklyAchievements) stats.weeklyAchievements = [];
    if (!stats.avatar) stats.avatar = null;
    return stats;
}

function saveStats(stats) {
    localStorage.setItem('rezeroStats', JSON.stringify(stats));
}

// ======================== АВАТАР И РАНГИ ========================
function initAvatar() {
    const stats = getStats();
    if (!stats.avatar) {
        const avatars = [
            { name: "Рем", url: "https://i.pinimg.com/736x/41/14/2b/41142b078c84bf1bf88dc56fe2c49cb9.jpg" },
            { name: "Эмилия", url: "https://i.pinimg.com/736x/2c/99/2c/2c992cf8071c32dcc9305ae1ada5a434.jpg" },
            { name: "Субару", url: "https://image.tensorartassets.com/cdn-cgi/image/w=600/model_showcase/716614421729794766/c9af7048-1e9a-7265-83f0-40c5d12f1615.jpeg" },
            { name: "Беатрис", url: "https://i.pinimg.com/736x/6c/a2/17/6ca2175f6dc716f2724d4f343d5b2dbc.jpg" }
        ];
        const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
        stats.avatar = randomAvatar.url;
        saveStats(stats);
    }
}

window.cycleAvatar = function() {
    const stats = getStats();
    const avatars = [
        { name: "Рем", url: "https://i.pinimg.com/736x/41/14/2b/41142b078c84bf1bf88dc56fe2c49cb9.jpg" },
        { name: "Эмилия", url: "https://i.pinimg.com/736x/2c/99/2c/2c992cf8071c32dcc9305ae1ada5a434.jpg" },
        { name: "Субару", url: "https://image.tensorartassets.com/cdn-cgi/image/w=600/model_showcase/716614421729794766/c9af7048-1e9a-7265-83f0-40c5d12f1615.jpeg" },
        { name: "Беатрис", url: "https://i.pinimg.com/736x/6c/a2/17/6ca2175f6dc716f2724d4f343d5b2dbc.jpg" }
    ];
    let currentIndex = avatars.findIndex(a => a.url === stats.avatar);
    if (currentIndex === -1) currentIndex = 0;
    const nextIndex = (currentIndex + 1) % avatars.length;
    stats.avatar = avatars[nextIndex].url;
    saveStats(stats);
    initFanBar();
    updateDeathDisplay();
};

function getRankClass(deaths) {
    if (deaths >= 100) return 'avatar-rank-5';
    if (deaths >= 50) return 'avatar-rank-4';
    if (deaths >= 25) return 'avatar-rank-3';
    if (deaths >= 10) return 'avatar-rank-2';
    if (deaths >= 5) return 'avatar-rank-1';
    return 'avatar-rank-0';
}

function getRank(deaths) {
    if (deaths >= 100) return { name: "Архиепископ", icon: "👑" };
    if (deaths >= 50) return { name: "Герой", icon: "⚔️" };
    if (deaths >= 25) return { name: "Воин", icon: "🛡️" };
    if (deaths >= 10) return { name: "Испытатель", icon: "🔥" };
    if (deaths >= 5) return { name: "Выживший", icon: "🌿" };
    return { name: "Жертва", icon: "💀" };
}

// ======================== ДОСТИЖЕНИЯ (ЛОГИКА) ========================
function initAchievementDates() {
    const stats = getStats();
    let updated = false;
    const now = Date.now();
    if (!stats.achievementUnlockDates) stats.achievementUnlockDates = {};
    for (const achId of stats.unlocked) {
        if (!stats.achievementUnlockDates[achId]) {
            stats.achievementUnlockDates[achId] = now;
            updated = true;
        }
    }
    if (updated) saveStats(stats);
}

function checkAndUnlockAchievements() {
    const stats = getStats();
    let anyNew = false;
    const now = Date.now();
    if (!achievementsDB || !Array.isArray(achievementsDB)) return;
    for (const ach of achievementsDB) {
        if (ach && !stats.unlocked.includes(ach.id) && ach.check(stats)) {
            stats.unlocked.push(ach.id);
            if (!stats.achievementUnlockDates) stats.achievementUnlockDates = {};
            stats.achievementUnlockDates[ach.id] = now;
            anyNew = true;
            showAchievementToast(ach);
            addWeeklyActivity('achievement', { achId: ach.id, title: ach.title });
        }
    }
    if (anyNew) saveStats(stats);
    else saveStats(stats);
}

function showAchievementToast(ach) {
    const toast = document.getElementById('achievementToast');
    const nameEl = document.getElementById('toastAchievementName');
    if (!toast || !nameEl) return;
    nameEl.textContent = ach.title;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 500);
    }, 4000);
}

window.openAchievementsModal = function() {
    const modal = document.getElementById('achievementsModal');
    const grid = document.getElementById('achievementsGrid');
    if (!modal || !grid) return;
    const stats = getStats();
    if (!stats.achievementsOpened) {
        stats.achievementsOpened = true;
        saveStats(stats);
        checkAndUnlockAchievements();
    }
    grid.innerHTML = achievementsDB.map(ach => {
        const isUnlocked = stats.unlocked.includes(ach.id);
        return `
            <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                <span class="ach-icon">${ach.icon}</span>
                <div class="ach-title">${ach.title}</div>
                <div class="ach-desc">${ach.desc}</div>
                <div class="ach-status">${isUnlocked ? '✅ Разблокировано' : '🔒 Закрыто'}</div>
            </div>
        `;
    }).join('');
    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('show'), 10);
};

window.closeAchievementsModal = function() {
    const modal = document.getElementById('achievementsModal');
    if (!modal) return;
    modal.classList.remove('show');
    setTimeout(() => modal.classList.add('hidden'), 300);
};

// ======================== АКТИВНОСТЬ ========================
function addWeeklyActivity(type, data) {
    const stats = getStats();
    const now = Date.now();
    if (type === 'opening') {
        if (!stats.weeklyOpenings) stats.weeklyOpenings = [];
        stats.weeklyOpenings.push({
            openingId: data.openingId,
            openingName: data.openingName,
            date: now
        });
        if (stats.weeklyOpenings.length > 50) stats.weeklyOpenings.shift();
    } else if (type === 'achievement') {
        if (!stats.weeklyAchievements) stats.weeklyAchievements = [];
        stats.weeklyAchievements.push({
            achId: data.achId,
            title: data.title,
            date: now
        });
        if (stats.weeklyAchievements.length > 50) stats.weeklyAchievements.shift();
    }
    saveStats(stats);
    renderWeeklyActivity();
}

// ======================== ОБНОВЛЁННАЯ ФУНКЦИЯ ОТОБРАЖЕНИЯ АКТИВНОСТИ ========================
function renderWeeklyActivity() {
    const container = document.getElementById('weeklyActivityContent');
    if (!container) return;
    const stats = getStats();
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    
    // 1. Последняя просмотренная серия аниме
    let lastEpisodeHtml = '';
    if (stats.lastWatchedAnime && stats.lastWatchedEpisode) {
        const anime = animeDatabase.find(a => a.id == stats.lastWatchedAnime);
        const animeTitle = anime ? anime.title : `ID:${stats.lastWatchedAnime}`;
        lastEpisodeHtml = `<div class="activity-item">🎬 <strong>Последняя серия:</strong> ${animeTitle} (${stats.lastWatchedEpisode} серия)</div>`;
    } else {
        lastEpisodeHtml = `<div class="activity-item">🎬 <strong>Последняя серия:</strong> нет просмотров</div>`;
    }


    // 3. Опенинги за неделю
    const recentOpenings = (stats.weeklyOpenings || []).filter(o => o.date >= weekAgo);
    const uniqueOpenings = [];
    const openingNames = new Set();
    for (let o of recentOpenings.reverse()) {
        if (!openingNames.has(o.openingName)) {
            openingNames.add(o.openingName);
            uniqueOpenings.push(o);
        }
    }
    let openingsHtml = '';
    if (uniqueOpenings.length > 0) {
        openingsHtml = `<div class="activity-item">🎵 <strong>Опенинги:</strong> ${uniqueOpenings.map(o => o.openingName).join(', ')}</div>`;
    } else {
        openingsHtml = `<div class="activity-item">🎵 <strong>Опенинги:</strong> ещё не слушали</div>`;
    }

    // 4. Достижения за неделю
    if (!stats.achievementUnlockDates) stats.achievementUnlockDates = {};
    const weeklyAchs = [];
    for (const achId of stats.unlocked) {
        const unlockDate = stats.achievementUnlockDates[achId];
        if (unlockDate && unlockDate >= weekAgo) {
            const ach = achievementsDB ? achievementsDB.find(a => a && a.id === achId) : null;
            if (ach) weeklyAchs.push(ach.title);
        }
    }
    let achievementsHtml = '';
    if (weeklyAchs.length > 0) {
        achievementsHtml = `<div class="activity-item">🏆 <strong>Достижения:</strong> ${weeklyAchs.join(', ')}</div>`;
    } else {
        achievementsHtml = `<div class="activity-item">🏆 <strong>Достижения:</strong> пока нет</div>`;
    }

    // Собираем всё вместе
    container.innerHTML = lastEpisodeHtml + openingsHtml + achievementsHtml;
}

// ======================== СМЕРТИ И БОНУСЫ ========================
window.claimDailyBonus = function() {
    const stats = getStats();
    const today = new Date().toDateString();
    const lastClaim = stats.dailyLastClaim;
    if (lastClaim !== today) {
        stats.deaths = (stats.deaths || 0) + 2;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        if (lastClaim === yesterdayStr) {
            stats.dailyStreak = (stats.dailyStreak || 0) + 1;
        } else {
            stats.dailyStreak = 1;
        }
        stats.dailyLastClaim = today;
        saveStats(stats);
        updateDeathDisplay();
        checkAndUnlockAchievements();
        initFanBar();
        renderWeeklyActivity();
        const toast = document.createElement('div');
        toast.className = 'achievement-toast show';
        toast.innerHTML = `<div class="toast-icon">🎁</div><div class="toast-content"><div class="toast-title">Ежедневный бонус!</div><div class="toast-name">+2 смерти! Серия: ${stats.dailyStreak}</div></div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    } else {
        const toast = document.createElement('div');
        toast.className = 'achievement-toast show';
        toast.innerHTML = `<div class="toast-icon">⏳</div><div class="toast-content"><div class="toast-title">Уже получено</div><div class="toast-name">Заходи завтра!</div></div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
};

function updateDeathDisplay() {
    const stats = getStats();
    const deathDisplay = document.getElementById('deathCountDisplay');
    if (deathDisplay) deathDisplay.textContent = stats.deaths || 0;
    const rankSpan = document.getElementById('rankValue');
    if (rankSpan) {
        const rank = getRank(stats.deaths || 0);
        rankSpan.innerHTML = `${rank.icon} ${rank.name}`;
    }
    const avatarFrame = document.querySelector('.avatar-frame');
    if (avatarFrame) {
        avatarFrame.classList.forEach(cls => {
            if (cls.startsWith('avatar-rank-')) avatarFrame.classList.remove(cls);
        });
        const rankClass = getRankClass(stats.deaths || 0);
        avatarFrame.classList.add(rankClass);
    }
}

function updateDeathCounter(animeId = null, epNumber = null) {
    const stats = getStats();
    stats.deaths = (stats.deaths || 0) + 1;
    
    if (stats.firstVisitBonusGiven && !stats.fastDeaths) {
        const start = stats.fastDeathsStartTime || Date.now();
        stats.fastDeathsStartTime = start;
        if (Date.now() - start <= 5 * 60 * 1000 && stats.deaths >= 5) {
            stats.fastDeaths = true;
        }
    }
    
    if (animeId && epNumber) {
        stats.totalEpisodesWatched = (stats.totalEpisodesWatched || 0) + 1;
        if (!stats.uniqueAnime) stats.uniqueAnime = [];
        if (!stats.uniqueAnime.includes(animeId)) stats.uniqueAnime.push(animeId);
        
        const now = Date.now();
        const weekMs = 7 * 24 * 60 * 60 * 1000;
        const key = `${animeId}-${epNumber}`;
        if (!stats.watchHistory) stats.watchHistory = {};
        if (!stats.watchHistory[key]) stats.watchHistory[key] = [];
        const recentViews = stats.watchHistory[key].filter(t => now - t < weekMs);
        if (recentViews.length >= 1) stats.hasTimeLoop = true;
        recentViews.push(now);
        stats.watchHistory[key] = recentViews;
        
        stats.lastWatchedAnime = animeId;
        stats.lastWatchedEpisode = epNumber;
    }
    
    saveStats(stats);
    updateDeathDisplay();
    document.body.style.animation = "shake 0.4s";
    setTimeout(() => document.body.style.animation = "", 400);
    
    if (stats.deaths === 100 && !stats.witchGlowShown) {
        stats.witchGlowShown = true;
        saveStats(stats);
        witchGlowEffect();
    }
    
    checkAndUnlockAchievements();
    initFanBar();
    renderWeeklyActivity();
}

function witchGlowEffect() {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'radial-gradient(circle, rgba(255,107,255,0.4), rgba(100,0,200,0.6))';
    overlay.style.pointerEvents = 'none';
    overlay.style.zIndex = 9999;
    overlay.style.animation = 'fadeOut 5s forwards';
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 5000);
    if (!document.querySelector('#glowStyle')) {
        const style = document.createElement('style');
        style.id = 'glowStyle';
        style.textContent = '@keyframes fadeOut { 0% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }';
        document.head.appendChild(style);
    }
}

window.resetDeathCounter = function() {
    const stats = getStats();
    if (confirm('Сбросить счётчик смертей?')) {
        if (stats.deaths >= 100) stats.resetAtHundred = true;
        stats.deaths = 0;
        saveStats(stats);
        updateDeathDisplay();
        checkAndUnlockAchievements();
        initFanBar();
        renderWeeklyActivity();
    }
};

// ======================== СЕКРЕТНЫЕ КОДЫ ========================
let clickCount = 0;
let clickTimer = null;
function setupSecretCode() {
    const footerHint = document.getElementById('footerHint');
    if (!footerHint) return;
    footerHint.addEventListener('click', () => {
        clickCount++;
        if (clickTimer) clearTimeout(clickTimer);
        clickTimer = setTimeout(() => clickCount = 0, 2000);
        if (clickCount === 3) {
            clickCount = 0;
            const code = prompt("🔮 Введи секретный код (rem или witch):");
            if (code === 'rem') {
                const stats = getStats();
                if (!stats.secretRem) {
                    stats.secretRem = true;
                    stats.deaths = (stats.deaths || 0) + 10;
                    saveStats(stats);
                    updateDeathDisplay();
                    checkAndUnlockAchievements();
                    showAchievementToast({ title: 'Любовь Рем', icon: '💙' });
                    alert("💙 Рем благословляет тебя! +10 возвратов смерти.");
                    initFanBar();
                    renderWeeklyActivity();
                } else {
                    alert("Ты уже получал благословение Рем.");
                }
            } else if (code === 'witch') {
                const stats = getStats();
                if (!stats.secretWitch) {
                    stats.secretWitch = true;
                    stats.deaths = (stats.deaths || 0) + 25;
                    saveStats(stats);
                    updateDeathDisplay();
                    checkAndUnlockAchievements();
                    showAchievementToast({ title: 'Ведьма зависти', icon: '🕯️' });
                    witchGlowEffect();
                    alert("🕯️ Ведьма дарует тебе силу! +25 возвратов смерти.");
                    initFanBar();
                    renderWeeklyActivity();
                } else {
                    alert("Сила Ведьмы уже была призвана.");
                }
            } else if (code) {
                alert("Неверный код...");
            }
        }
    });
}

// ======================== ЗВУК ВОЗВРАТА ========================
let returnSound = null;
function initReturnSound() {
    try {
        returnSound = new Audio('return-by-death.mp3');
        returnSound.volume = 0.6;
    } catch(e) { console.warn("Audio not supported"); }
}
function playReturnSound() {
    if (returnSound) {
        returnSound.currentTime = 0;
        returnSound.play().catch(() => {});
    }
}

// ======================== ЛОГОТИП И ПАСХАЛКИ ========================
function setupLogoEasterEgg() {
    const logos = document.querySelectorAll('.magic-logo');
    logos.forEach(logo => {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            playReturnSound();
            const stats = getStats();
            stats.logoClicks = (stats.logoClicks || 0) + 1;
            saveStats(stats);
            checkAndUnlockAchievements();
            const today = new Date();
            if (today.getMonth() === 3 && today.getDate() === 1) {
                alert("🎉 С днём рождения, Субару! 🎉");
                document.body.style.animation = "shake 0.5s";
                setTimeout(() => document.body.style.animation = "", 500);
            }
            if (stats.logoClicks % 5 === 0 && stats.logoClicks > 0) {
                const msg = document.getElementById('secretMessage');
                if (msg) {
                    msg.textContent = "✨ «Я верю в тебя, Субару» — Эмилия ✨";
                    msg.style.opacity = "1";
                    msg.style.color = "#ff6bff";
                    msg.style.fontSize = "1.3rem";
                    document.body.style.boxShadow = "inset 0 0 100px rgba(255, 107, 255, 0.3)";
                    setTimeout(() => {
                        msg.style.opacity = "0.5";
                        msg.textContent = "Благословение Ведьмы";
                        msg.style.fontSize = "0.9rem";
                        document.body.style.boxShadow = "none";
                    }, 6000);
                }
            }
        });
    });
}

// ======================== ПРИВЕТСТВЕННЫЙ БОНУС ========================
function applyWelcomeBonus() {
    const stats = getStats();
    if (stats.firstVisitBonusGiven) return false;
    stats.deaths = (stats.deaths || 0) + 5;
    stats.firstVisitBonusGiven = true;
    stats.fastDeathsStartTime = Date.now();
    saveStats(stats);
    showWelcomeModal();
    checkAndUnlockAchievements();
    updateDeathDisplay();
    return true;
}

function showWelcomeModal() {
    const modalHtml = `
        <div id="welcomeModal" class="modal-overlay show" style="z-index: 10001;">
            <div class="modal-content" style="max-width: 500px; text-align: center;">
                <button class="modal-close" onclick="closeWelcomeModal()">✕</button>
                <h2>✨ Добро пожаловать в Re:Zero! ✨</h2>
                <p style="margin: 1rem 0;">Ты оказался в этом мире, как и Субару.</p>
                <p>🎁 <strong>Твой бонус:</strong> +5 «Возвратов смерти» (смелости ради).</p>
                <p>🏆 Получено достижение: <strong>Новичок в этом мире</strong>.</p>
                <p>💡 <em>Подсказка: кликай на логотип ReZero — там скрыта магия!</em></p>
                <p>🔮 <em>Тайна: трижды кликни на футер и введи "rem" или "witch".</em></p>
                <button onclick="closeWelcomeModal()" class="watch-btn" style="margin-top: 1rem;">Понятно!</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

window.closeWelcomeModal = function() {
    const modal = document.getElementById('welcomeModal');
    if (modal) modal.remove();
};

// ======================== МУЗЫКАЛЬНЫЙ ПЛЕЕР ========================
let audioPlayer = null;
let isPlaying = false;
let currentOpeningId = null;
let openingPlayStarted = false;

function initMusicPlayer() {
    const playBtn = document.getElementById('playPauseMusicBtn');
    const select = document.getElementById('openingSelect');
    const volumeSlider = document.getElementById('musicVolume');
    const progressSlider = document.getElementById('musicProgress');
    const currentTimeEl = document.getElementById('currentTimeMusic');
    const totalTimeEl = document.getElementById('totalTimeMusic');
    if (!playBtn || !select) return;

    audioPlayer = new Audio();
    audioPlayer.volume = volumeSlider ? parseFloat(volumeSlider.value) : 0.5;

    function updateTime() {
        if (audioPlayer && currentTimeEl && totalTimeEl && progressSlider) {
            const current = audioPlayer.currentTime || 0;
            const duration = audioPlayer.duration || 0;
            const curMins = Math.floor(current / 60);
            const curSecs = Math.floor(current % 60);
            currentTimeEl.textContent = `${curMins}:${curSecs.toString().padStart(2, '0')}`;
            if (duration > 0) {
                const durMins = Math.floor(duration / 60);
                const durSecs = Math.floor(duration % 60);
                totalTimeEl.textContent = `${durMins}:${durSecs.toString().padStart(2, '0')}`;
                progressSlider.value = (current / duration) * 100;
            }
        }
    }

    function trackOpeningListen() {
        if (currentOpeningId && !openingPlayStarted) {
            openingPlayStarted = true;
            const stats = getStats();
            if (!stats.openingsListened) stats.openingsListened = [];
            if (!stats.openingsListened.includes(currentOpeningId)) {
                stats.openingsListened.push(currentOpeningId);
                saveStats(stats);
                checkAndUnlockAchievements();
            }
            const selectEl = document.getElementById('openingSelect');
            const openingName = selectEl.options[currentOpeningId]?.text || 'Опенинг';
            addWeeklyActivity('opening', { 
                openingId: currentOpeningId, 
                openingName: openingName 
            });
        }
    }

    function loadTrack(url, openingId) {
        if (!audioPlayer) return;
        audioPlayer.src = url;
        audioPlayer.load();
        audioPlayer.volume = volumeSlider ? parseFloat(volumeSlider.value) : 0.5;
        if (progressSlider) progressSlider.value = 0;
        if (currentTimeEl) currentTimeEl.textContent = '0:00';
        if (totalTimeEl) totalTimeEl.textContent = '0:00';
        currentOpeningId = openingId;
        openingPlayStarted = false;
        audioPlayer.play()
            .then(() => {
                playBtn.textContent = '⏸';
                playBtn.classList.add('playing');
            })
            .catch(e => {
                console.warn('Ошибка воспроизведения:', e);
                playBtn.textContent = '▶';
                playBtn.classList.remove('playing');
            });
    }

    select.addEventListener('change', function() {
        const value = this.value;
        const selectedIndex = this.selectedIndex;
        if (value) {
            if (audioPlayer) {
                audioPlayer.pause();
                audioPlayer.currentTime = 0;
            }
            loadTrack(value, selectedIndex);
        } else {
            if (audioPlayer) {
                audioPlayer.pause();
                audioPlayer.currentTime = 0;
            }
            currentOpeningId = null;
            openingPlayStarted = false;
            playBtn.textContent = '▶';
            playBtn.classList.remove('playing');
            if (currentTimeEl) currentTimeEl.textContent = '0:00';
            if (totalTimeEl) totalTimeEl.textContent = '0:00';
            if (progressSlider) progressSlider.value = 0;
        }
    });

    // ===== ИСПРАВЛЕННЫЙ ОБРАБОТЧИК КНОПКИ =====
    playBtn.addEventListener('click', function() {
        if (!audioPlayer) return;
        // Если источник не выбран, автоматически выбираем первый опенинг
        if (!audioPlayer.src) {
            if (select.options.length > 1) {
                select.selectedIndex = 1;
                select.dispatchEvent(new Event('change'));
            }
            return;
        }
        if (audioPlayer.paused) {
            audioPlayer.play()
                .then(() => {
                    playBtn.textContent = '⏸';
                    playBtn.classList.add('playing');
                })
                .catch(e => {
                    console.warn('Ошибка воспроизведения:', e);
                    playBtn.textContent = '▶';
                    playBtn.classList.remove('playing');
                });
        } else {
            audioPlayer.pause();
            playBtn.textContent = '▶';
            playBtn.classList.remove('playing');
        }
    });

    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            if (audioPlayer) audioPlayer.volume = parseFloat(this.value);
        });
    }
    if (progressSlider) {
        progressSlider.addEventListener('input', function() {
            if (audioPlayer && audioPlayer.duration > 0) {
                audioPlayer.currentTime = (parseFloat(this.value) / 100) * audioPlayer.duration;
            }
        });
    }
    audioPlayer.addEventListener('timeupdate', updateTime);
    audioPlayer.addEventListener('loadedmetadata', updateTime);
    audioPlayer.addEventListener('playing', trackOpeningListen);
    audioPlayer.addEventListener('ended', function() {
        playBtn.textContent = '▶';
        playBtn.classList.remove('playing');
        if (progressSlider) progressSlider.value = 0;
        if (currentTimeEl) currentTimeEl.textContent = '0:00';
    });
    setInterval(updateTime, 500);
}

// ======================== ГИФ (LAZY LOAD) ========================
function setupOptimizedGif(gifUrl) {
    const img = document.getElementById('sideGif');
    if (!img || !gifUrl) return;
    img.setAttribute('data-src', gifUrl);
    img.classList.add('gif-placeholder');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const dataSrc = img.getAttribute('data-src');
                    if (dataSrc && img.src !== dataSrc) {
                        img.src = dataSrc;
                        img.removeAttribute('data-src');
                        img.onload = () => img.classList.remove('gif-placeholder');
                        img.onerror = () => {
                            img.src = 'https://media1.tenor.com/m/ot_gFk4DnpAAAAAd/rem-dance.gif';
                            img.classList.remove('gif-placeholder');
                        };
                    }
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '200px' });
        observer.observe(img);
    } else {
        img.src = gifUrl;
        img.setAttribute('fetchpriority', 'low');
    }
}

// ======================== КАРТОЧКИ АНИМЕ ========================
function renderAnimeCards(filterText = "") {
    const grid = document.getElementById('animeGrid');
    if (!grid) return;
    const lowerFilter = filterText.toLowerCase().trim();
    const filtered = lowerFilter ? animeDatabase.filter(a => a.title.toLowerCase().includes(lowerFilter)) : animeDatabase;
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results" style="padding:2rem; text-align:center;">😢 Ничего не найдено</div>`;
        return;
    }
    grid.innerHTML = filtered.map(anime => {
        const safeTitle = escapeHtml(anime.title);
        const safeGenre = escapeHtml(anime.genre.split(',')[0]);
        return `
            <div class="anime-card" data-id="${anime.id}">
                <img class="poster-img" src="${anime.posterImg}" alt="${safeTitle}" loading="lazy" onerror="this.src='https://via.placeholder.com/220x280?text=No+Image'">
                <div class="card-content">
                    <h3>${safeTitle}</h3>
                    <div class="card-meta">
                        <span>${safeGenre}</span>
                        <span>${anime.year}</span>
                    </div>
                    <a href="watch.html?id=${anime.id}" class="watch-btn">▶ Смотреть</a>
                </div>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.anime-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.watch-btn')) {
                const stats = getStats();
                if (!stats.firstCardClick) {
                    stats.firstCardClick = true;
                    saveStats(stats);
                    checkAndUnlockAchievements();
                    const toast = document.createElement('div');
                    toast.className = 'achievement-toast show';
                    toast.innerHTML = `<div class="toast-icon">👣</div><div class="toast-content"><div class="toast-title">Достижение разблокировано!</div><div class="toast-name">Первый шаг</div></div>`;
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 3000);
                }
            }
        });
    });
}

// ======================== ПАНЕЛЬ ПРОФИЛЯ ========================
function initFanBar() {
    const bar = document.getElementById('fanBarContainer');
    if (!bar) return;
    const stats = getStats();
    const rank = getRank(stats.deaths || 0);
    const rankClass = getRankClass(stats.deaths || 0);
    let lastEpisodeText = "Нет просмотров";
    if (stats.lastWatchedAnime && stats.lastWatchedEpisode) {
        const anime = animeDatabase.find(a => a.id == stats.lastWatchedAnime);
        if (anime) {
            lastEpisodeText = `${anime.title} (${stats.lastWatchedEpisode} серия)`;
        } else {
            lastEpisodeText = `ID:${stats.lastWatchedAnime} (${stats.lastWatchedEpisode})`;
        }
    }
    bar.innerHTML = `
    <div class="avatar-frame ${rankClass}" onclick="cycleAvatar()" style="cursor: pointer;">
        <img src="${stats.avatar || 'https://via.placeholder.com/70'}" alt="Avatar" onerror="this.src='https://via.placeholder.com/70'">
    </div>
        <div class="death-counter-box">
            <span class="icon">💀</span>
            <div style="display:flex; flex-direction:column; align-items:center;">
                <span class="label">Возвратов смерти</span>
                <span id="deathCountDisplay">${stats.deaths || 0}</span>
            </div>
        </div>
        <div class="rank-section">
            <span>🏅 Ранг:</span>
            <span id="rankValue" class="rank-badge">${rank.icon} ${rank.name}</span>
        </div>
        <div class="last-episode">
            <span>📺 Последняя серия:</span>
            <span title="${lastEpisodeText}">${lastEpisodeText}</span>
        </div>
        <button class="daily-bonus-btn" onclick="claimDailyBonus()">🎁 Ежедневный бонус</button>
        <button class="reset-deaths-btn" onclick="resetDeathCounter()">↺ Сбросить</button>
    `;
}

// ======================== ПОДСКАЗКА ПО ЛОГОТИПУ ========================
function showLogoTip() {
    const stats = getStats();
    if (stats.firstVisitBonusGiven && !stats.logoTipShown) {
        setTimeout(() => {
            const tip = document.createElement('div');
            tip.className = 'achievement-toast show';
            tip.innerHTML = `<div class="toast-icon">🔮</div><div class="toast-content"><div class="toast-title">Секрет!</div><div class="toast-name">Кликни на логотип ReZero ✨</div></div>`;
            document.body.appendChild(tip);
            setTimeout(() => tip.remove(), 5000);
            stats.logoTipShown = true;
            saveStats(stats);
        }, 10000);
    }
}

// ======================== ГЛАВНАЯ СТРАНИЦА ========================
function initHomePage() {
    initAchievementDates();
    initAvatar();
    applyWelcomeBonus();
    renderAnimeCards();
    initFanBar();
    setupLogoEasterEgg();
    initReturnSound();
    hideLoadingScreen();
    initMusicPlayer();
    showLogoTip();
    setupSecretCode();
    renderWeeklyActivity();
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.addEventListener('input', e => renderAnimeCards(e.target.value));
}

// ======================== СТРАНИЦА ПРОСМОТРА ========================
function getAnimeIdFromUrl() {
    const id = new URLSearchParams(window.location.search).get('id');
    return id ? parseInt(id, 10) : null;
}

function displayAnimeInfo(anime) {
    const titleEl = document.getElementById('animeTitle');
    const metaEl = document.getElementById('animeMeta');
    const descEl = document.getElementById('animeDescription');
    if (titleEl) titleEl.innerText = anime.title;
    if (metaEl) metaEl.innerText = `${anime.genre} • ${anime.year} год`;
    if (descEl) descEl.innerText = anime.description || "Описание отсутствует.";
}

function isGoogleDriveUrl(url) {
    return url && url.includes('drive.google.com');
}

function getDriveEmbedUrl(url) {
    const match = url.match(/\/file\/d\/([^/?]+)/);
    return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
}

// ======================== ДОБАВЛЕННЫЕ ФУНКЦИИ ДЛЯ СКАЧИВАНИЯ ========================
// Глобальная переменная для хранения текущего URL видео (для кнопки скачивания в плеере)
let currentVideoUrl = null;

// Функция для получения ссылки на скачивание из Google Drive
function getDriveDownloadUrl(url) {
    if (!url) return null;
    if (url.includes('drive.google.com')) {
        const match = url.match(/\/file\/d\/([^/?]+)/);
        if (match) {
            return `https://drive.google.com/uc?export=download&id=${match[1]}`;
        }
    }
    return null;
}

// Обновлённая функция настройки плеера (сохраняет currentVideoUrl)
function setupPlayer(videoUrl) {
    const container = document.getElementById('playerContainer');
    const controls = document.getElementById('videoControls');
    if (!container) return;
    container.innerHTML = '';
    // Сохраняем текущий URL для кнопки скачивания
    currentVideoUrl = videoUrl;
    if (!videoUrl) {
        container.innerHTML = '<div style="padding:2rem;text-align:center;">Серия временно недоступна</div>';
        if (controls) controls.style.display = 'none';
        return;
    }
    if (isGoogleDriveUrl(videoUrl)) {
        const iframe = document.createElement('iframe');
        iframe.src = getDriveEmbedUrl(videoUrl);
        iframe.allow = "autoplay; encrypted-media";
        iframe.allowFullscreen = true;
        iframe.style.width = '100%';
        iframe.style.height = '500px';
        iframe.style.border = 'none';
        container.appendChild(iframe);
        if (controls) controls.style.display = 'none';
    } else {
        if (controls) controls.style.display = 'flex';
        const video = document.createElement('video');
        video.controls = false;
        video.style.width = '100%';
        video.style.maxHeight = '500px';
        const source = document.createElement('source');
        source.src = videoUrl;
        source.type = 'video/mp4';
        video.appendChild(source);
        container.appendChild(video);
        
        const playPauseBtn = document.getElementById('playPauseBtn');
        const volSlider = document.getElementById('volumeSlider');
        if (playPauseBtn) {
            playPauseBtn.onclick = () => video.paused ? video.play().catch(e=>console.warn(e)) : video.pause();
            video.onplay = () => playPauseBtn.innerText = '⏸ Pause';
            video.onpause = () => playPauseBtn.innerText = '▶ Play';
            video.onended = () => playPauseBtn.innerText = '▶ Play';
        }
        if (volSlider) {
            volSlider.oninput = (e) => video.volume = parseFloat(e.target.value);
        }
    }
}

// Обновлённая функция рендеринга списка серий (с кнопкой скачивания)
function renderEpisodesList(anime) {
    const grid = document.getElementById('episodesGrid');
    if (!grid) return;
    if (!anime.episodes || anime.episodes.length === 0) {
        grid.innerHTML = '<p>Серии отсутствуют</p>';
        return;
    }
    grid.innerHTML = anime.episodes.map(ep => {
        const videoUrl = ep.videoUrl || '';
        const downloadUrl = getDriveDownloadUrl(videoUrl);
        const hasDownload = downloadUrl && videoUrl !== '';
        return `
            <div class="episode-card" data-url="${videoUrl}">
                <div class="episode-number">Серия ${ep.number}</div>
                <div class="episode-title">${escapeHtml(ep.title) || 'Без названия'}</div>
                ${hasDownload ? `<a href="${downloadUrl}" download class="download-btn" title="Скачать серию" onclick="event.stopPropagation();">⬇ Скачать</a>` : ''}
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.episode-card').forEach(card => {
        card.addEventListener('click', function() {
            playReturnSound();
            const epNum = this.querySelector('.episode-number').textContent.replace('Серия ', '').trim();
            updateDeathCounter(anime.id, epNum);
            const url = this.dataset.url;
            setupPlayer(url);
            currentVideoUrl = url;
        });
    });
}

function initWatchPage() {
    initAchievementDates();
    const id = getAnimeIdFromUrl();
    if (!id) {
        document.getElementById('animeTitle').innerText = "Ошибка ID";
        return;
    }
    const anime = animeDatabase.find(a => a.id === id);
    if (!anime) {
        document.getElementById('animeTitle').innerText = "Аниме не найдено";
        return;
    }
    initReturnSound();
    setupLogoEasterEgg();
    displayAnimeInfo(anime);
    setupOptimizedGif(anime.gifUrl);
    setupPlayer(anime.episodes?.[0]?.videoUrl);
    renderEpisodesList(anime);
    hideLoadingScreen();
    document.getElementById('backButton')?.addEventListener('click', () => window.location.href = 'index.html');

    // Обработчик для кнопки скачивания в плеере
    const downloadBtn = document.getElementById('downloadCurrentBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            if (currentVideoUrl) {
                const downloadUrl = getDriveDownloadUrl(currentVideoUrl);
                if (downloadUrl) {
                    window.open(downloadUrl, '_blank');
                } else {
                    alert('Ссылка на скачивание недоступна для этого видео.');
                }
            } else {
                alert('Сначала выберите серию.');
            }
        });
    }
}

// ======================== НОВЕЛЛА ========================
const novelChapters = [
    {
        id: 1,
        title: 'Том 1 Глава 0',
        text:''
    }
];

// ======================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ========================
function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function hideLoadingScreen() {
    const loading = document.getElementById('loadingScreen');
    if (loading) {
        loading.classList.add('hidden');
        setTimeout(() => loading.style.display = 'none', 800);
    }
}

// ======================== ОБЩАЯ ИНИЦИАЛИЗАЦИЯ ========================
document.addEventListener('DOMContentLoaded', () => {
    // Стиль для тряски
    if (!document.querySelector('#deathShakeStyle')) {
        const style = document.createElement('style');
        style.id = 'deathShakeStyle';
        style.textContent = `@keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }`;
        document.head.appendChild(style);
    }

    // Скрываем загрузочный экран через 3 секунды, если он ещё не скрыт
    setTimeout(() => {
        const loading = document.getElementById('loadingScreen');
        if (loading && !loading.classList.contains('hidden')) {
            loading.classList.add('hidden');
            setTimeout(() => loading.style.display = 'none', 800);
        }
    }, 3000);

    const isIndex = document.getElementById('animeGrid') !== null;
    const isWatch = document.getElementById('playerContainer') !== null;
    const isNovel = document.getElementById('novelChaptersList') !== null;
    const isRead = document.getElementById('readChapterTitle') !== null;

    // Общие инициализации для всех страниц
    initAchievementDates();
    initAvatar();
    initReturnSound();
    setupLogoEasterEgg();
    setupSecretCode();
    initMusicPlayer();

    if (isIndex) {
        initHomePage();
    } else if (isWatch) {
        initWatchPage();
    } else if (isNovel) {
        initNovelPage();
    } else if (isRead) {
        initReadPage();
    }
});