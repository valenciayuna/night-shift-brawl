# Story scenes: hero -> stage -> scene -> lines [kind, name, id, en, expr]
KAI = [
 # stage 0 rooftop, boss warden
 dict(
  intro=[["kai","KAI","Balikin tas itu! Nasi gorengnya masih punya harga diri.","Give that bag back! The fried rice still has its dignity.","angry"],
         ["spike","SPIKE","Bos kami bilang isinya upeti malam.","Our boss says what's inside is tonight's tribute.","smug"],
         ["kai","KAI","Bosmu perlu belajar baca label bekal.","Your boss needs to learn to read a lunch label.","angry"]],
  mid=[["kai","KAI","Dua gelombang cuma buat satu tas bekal. Serius?","Two waves for one lunch bag. Seriously?","shock"],
       ["spike","SPIKE","Tas itu sekarang properti Lampu Padam!","That bag is Blackout property now!","angry"]],
  boss=[["warden","WARDEN","Kurir kecil. Atap ini wilayahku. Tasmu sudah kusita.","Little courier. This rooftop is mine. Your bag is seized.","smug"],
        ["kai","KAI","Sitaanku cuma satu: wajahmu, sekarang juga.","I've got one seizure for you: your face, right now.","angry"]],
  clear=[["warden","WARDEN","Ugh... tas itu... dibawa ke gang bawah...","Ugh... the bag... they took it to the alley below...","hurt"],
         ["kai","KAI","Gang. Oke. Nasi goreng, tunggu aku.","The alley. Okay. Fried rice, wait for me.","happy"]]),
 # stage 1 alley, boss cutter
 dict(
  intro=[["kai","KAI","Kalian menghadang kurir demi sekotak makan malam?","You ambush a courier for one box of dinner?","shock"],
         ["cobra","COBRA","Kami dibayar per pukulan. Makanannya bonus.","We get paid per punch. The food is a bonus.","smug"],
         ["kai","KAI","Oke. Bonusnya kalian bungkus sendiri.","Fine. You can wrap your own bonus.","angry"]],
  mid=[["cobra","COBRA","Dia masih berdiri?! Panggil yang lain!","He's still standing?! Call the others!","shock"],
       ["kai","KAI","Panggil aja. Aku lagi pemanasan.","Call them. I'm just warming up.","smug"]],
  boss=[["cutter","CUTTER","Kai, ya? Tas bekalmu sudah di gudang. Aku cuma penjaga gang.","Kai, right? Your bag is in the warehouse. I just guard this alley.","smug"],
        ["kai","KAI","Kalau begitu minggir, penjaga. Atau kuparkir kamu di tong sampah.","Then move, guard. Or I'll park you in a trash can.","angry"]],
  clear=[["cutter","CUTTER","Gudang... dermaga lama... Warden yang pegang kuncinya...","The warehouse... old dock... Warden holds the key...","hurt"],
         ["kai","KAI","Warden lagi. Dia hutang dua ronde sama aku.","Warden again. He owes me two rounds.","angry"]]),
 # stage 2 warehouse, boss warden
 dict(
  intro=[["warden","WARDEN","Aku cuma menyimpan barang sitaan. Jangan pukul orang lembur.","I only store seized goods. Don't hit a man on overtime.","smug"],
         ["kai","KAI","Aku juga lembur. Bedanya, aku dibayar pakai tip.","I'm on overtime too. Difference is, I get paid in tips.","smug"],
         ["warden","WARDEN","Kalau begitu tip ini: awas, Kai!","Then here's a tip: watch out, Kai!","angry"]],
  mid=[["kai","KAI","Gudang sebesar ini isinya barang sitaan semua?","A warehouse this big, full of seized goods?","shock"],
       ["gorate","GORATE","Termasuk bekalmu, kurir. Dan sebentar lagi kamu.","Including your lunch, courier. And soon, you.","angry"]],
  boss=[["warden","WARDEN","Ronde dua, kurir. Kali ini aku tidak main-main.","Round two, courier. This time I'm not playing.","angry"],
        ["kai","KAI","Bagus. Aku juga sudah lapar beneran sekarang.","Good. Because now I'm really hungry.","angry"]],
  clear=[["warden","WARDEN","Tasnya... sudah naik kereta terakhir... ke dojo Landlord...","The bag... it's on the last train... to the Landlord's dojo...","hurt"],
         ["kai","KAI","Kereta terakhir. Tentu saja. Lari, Kai, lari!","The last train. Of course. Run, Kai, run!","shock"]]),
 # stage 3 station, boss cutter
 dict(
  intro=[["kai","KAI","Mereka kabur naik kereta terakhir. Tentu saja.","They escaped on the last train. Of course.","sad"],
         ["cutter","CUTTER","Tiket atau alasan, kurir?","Ticket or excuse, courier?","smug"],
         ["kai","KAI","Alasanku: bekal ini hampir jadi sarapan.","My excuse: this lunch is almost breakfast.","angry"]],
  mid=[["kai","KAI","Peron ini panjang banget. Keretanya mana?!","This platform never ends. Where is that train?!","shock"],
       ["bruno","BRUNO","Di ujung, nak. Lewati aku dulu.","At the end, kid. Through me first.","smug"]],
  boss=[["cutter","CUTTER","Kita lagi, Kai. Kereta itu tidak akan menunggu.","Us again, Kai. That train won't wait.","smug"],
        ["kai","KAI","Makanya minggir cepat, Cutter. Ini jadwal terakhirku.","Then move fast, Cutter. This is my last schedule.","angry"]],
  clear=[["cutter","CUTTER","Keretanya... berhenti di dojo... Landlord nunggu kamu...","The train... stops at the dojo... the Landlord is waiting...","hurt"],
         ["kai","KAI","Bagus. Biar dia tunggu. Aku datang bawa tagihan.","Good. Let him wait. I'm bringing the bill.","smug"]]),
 # stage 4 dojo, boss landlord
 dict(
  intro=[["landlord","THE LANDLORD","Kau mengejar satu tas sampai ke dojo. Memalukan.","You chased one bag all the way to my dojo. Pathetic.","smug"],
         ["kai","KAI","Ada telur setengah matang di dalamnya. Ini soal kehormatan.","There's a soft-boiled egg inside. This is about honor.","angry"],
         ["landlord","THE LANDLORD","Mari selesaikan sebelum telurnya matang.","Then let's finish before the egg cooks through.","angry"]],
  mid=[["kai","KAI","Anak buahmu habis, Landlord. Tinggal kita berdua.","Your men are done, Landlord. Just you and me now.","smug"],
       ["landlord","THE LANDLORD","Berani juga kau, kurir kecil.","Bold words, little courier.","angry"]],
  boss=[["landlord","THE LANDLORD","Tas ini simbol. Kota ini bayar upeti, atau lampu padam.","This bag is a symbol. This city pays tribute, or the lights go out.","angry"],
        ["kai","KAI","Kota ini cuma mau makan malam dengan tenang. Mulai dari aku.","This city just wants dinner in peace. Starting with me.","angry"]],
  clear=[["landlord","THE LANDLORD","Kalah... oleh kurir... dan sebungkus nasi goreng...","Beaten... by a courier... and a pack of fried rice...","hurt"],
         ["kai","KAI","Tasnya kembali. Telurnya... masih setengah matang. Sempurna.","The bag is back. The egg... still soft-boiled. Perfect.","happy"]]),
]
KAI_ENDING=[["kai","KAI","Bekal sampai. Shift selesai. Kota boleh tidur lagi.","Delivery made. Shift over. The city can sleep again.","happy"],
            ["kai","KAI","Besok malam? Biar Lampu Padam yang lembur mikirin aku.","Tomorrow night? Let the Blackout gang work overtime thinking about me.","smug"]]

VEX = [
 dict(
  intro=[["vex","VEX","Dulu aku yang jaga atap ini buat Lampu Padam. Sekarang aku yang bakar jalannya.","I used to guard this rooftop for the Blackout. Now I burn their road down.","angry"],
         ["spike","SPIKE","Pengkhianat berani balik? Bos nyimpen buku utang keluargamu, Vex.","The traitor dares return? The boss holds your family's debt book, Vex.","smug"],
         ["vex","VEX","Makanya aku datang. Buku itu pulang sama aku malam ini.","That's why I'm here. That book goes home with me tonight.","angry"]],
  mid=[["spike","SPIKE","Dia hafal semua gerakan kita!","She knows all our moves!","shock"],
       ["vex","VEX","Aku yang ngajarin. Kalian yang lupa belajar.","I taught you. You forgot to study.","smug"]],
  boss=[["warden","WARDEN","Vex. Atap ini bukan tempatmu lagi.","Vex. This rooftop is no longer your place.","angry"],
        ["vex","VEX","Tempatku di mana pun buku utang itu disembunyikan, Warden.","My place is wherever that debt book is hidden, Warden.","angry"]],
  clear=[["warden","WARDEN","Bukunya... di gang... Cutter yang bawa...","The book... in the alley... Cutter has it...","hurt"],
         ["vex","VEX","Cutter. Teman lama. Ini bakal personal.","Cutter. Old friend. This gets personal.","sad"]]),
 dict(
  intro=[["vex","VEX","Gang ini dulu wilayahku. Tiap sudut aku hafal.","This alley was my territory. I know every corner.","smug"],
         ["cobra","COBRA","Hafal juga cara kami ngeroyok pengkhianat?","Do you remember how we swarm traitors?","smug"],
         ["vex","VEX","Hafal. Aku yang ngajarin. Sayang kalian murid lambat.","I remember. I taught you. Shame you're slow students.","smug"]],
  mid=[["cobra","COBRA","Kenapa dia makin cepat?!","Why is she getting faster?!","shock"],
       ["vex","VEX","Karena adikku nunggu di rumah. Minggir.","Because my sister is waiting at home. Move.","angry"]],
  boss=[["cutter","CUTTER","Vex. Dulu kita satu tim. Sekarang kamu buronan geng.","Vex. We were a team once. Now you're the gang's fugitive.","sad"],
        ["vex","VEX","Tim bubar waktu kalian sandera keluargaku, Cutter.","The team ended when you took my family hostage, Cutter.","angry"]],
  clear=[["cutter","CUTTER","Bukunya... di gudang Warden... Vex, maaf...","The book... in Warden's warehouse... Vex, I'm sorry...","hurt"],
         ["vex","VEX","Simpan maafmu. Aku butuh bukunya, bukan kata-katamu.","Keep your sorry. I need the book, not your words.","sad"]]),
 dict(
  intro=[["warden","WARDEN","Vex. Barang sitaan dan buku utang ada di gudangku. Mau nego?","Vex. The seized goods and debt book are in my warehouse. Negotiate?","smug"],
         ["vex","VEX","Negosiasiku pakai katana, Warden. Kamu yang ngajarin dulu.","I negotiate with a katana, Warden. You taught me that.","angry"],
         ["warden","WARDEN","Kalau begitu jangan salahkan gurumu.","Then don't blame your teacher.","angry"]],
  mid=[["vex","VEX","Semua barang sitaan ini... dari warga yang kalian peras.","All these seized goods... from people you extorted.","sad"],
       ["gorate","GORATE","Dan kamu dulu bantu ngumpulin, Vex.","And you used to help collect them, Vex.","smug"]],
  boss=[["warden","WARDEN","Buku itu jaminan adikmu tetap aman. Pikir lagi.","That book keeps your sister safe. Think again.","angry"],
        ["vex","VEX","Adikku aman kalau buku itu terbakar. Mulai, Warden.","My sister is safe when that book burns. Begin, Warden.","angry"]],
  clear=[["warden","WARDEN","Bukunya... sudah dikirim kereta terakhir... ke Landlord...","The book... sent on the last train... to the Landlord...","hurt"],
         ["vex","VEX","Selalu selangkah di depan. Kereta terakhir, aku datang.","Always one step ahead. Last train, here I come.","angry"]]),
 dict(
  intro=[["vex","VEX","Kereta terakhir. Landlord kabur bawa buku utang adikku.","The last train. The Landlord fled with my sister's debt book.","angry"],
         ["cutter","CUTTER","Adikmu aman selama kamu nurut, Vex.","Your sister is safe as long as you obey, Vex.","smug"],
         ["vex","VEX","Salah. Adikku aman kalau kamu tumbang.","Wrong. My sister is safe when you fall.","angry"]],
  mid=[["bruno","BRUNO","Vex kecil sekarang berani lawan geng sendiri.","Little Vex, brave enough to fight her own gang now.","smug"],
       ["vex","VEX","Geng ini yang ninggalin aku duluan, Bruno.","This gang abandoned me first, Bruno.","sad"]],
  boss=[["cutter","CUTTER","Turun dari peron ini, Vex. Terakhir kali aku minta baik-baik.","Leave this platform, Vex. Last time I ask nicely.","angry"],
        ["vex","VEX","Kamu nggak pernah baik, Cutter. Itu masalahnya.","You were never nice, Cutter. That's the problem.","angry"]],
  clear=[["cutter","CUTTER","Dojo... Landlord nunggu... dia tahu kamu datang...","The dojo... the Landlord waits... he knows you're coming...","hurt"],
         ["vex","VEX","Biar dia tahu. Aku nggak sembunyi lagi.","Let him know. I'm done hiding.","smug"]]),
 dict(
  intro=[["landlord","THE LANDLORD","Kau kembali, anak didikku. Utang keluarga tidak lunas pakai tinju.","You return, my student. Family debt isn't paid with fists.","smug"],
         ["vex","VEX","Bukan tinju. Ini surat pengunduran diri, kutulis di wajahmu.","Not fists. This is my resignation letter, written on your face.","angry"],
         ["landlord","THE LANDLORD","Mari lihat siapa yang masih berdiri saat lampu padam.","Let's see who still stands when the lights go out.","angry"]],
  mid=[["vex","VEX","Dulu aku takut sama kamu. Sekarang cuma kasihan.","I used to fear you. Now I just pity you.","sad"],
       ["landlord","THE LANDLORD","Kasihan tidak membayar utang, Vex.","Pity doesn't pay debts, Vex.","angry"]],
  boss=[["landlord","THE LANDLORD","Buku ini nyawa keluargamu. Satu langkah lagi, kubakar.","This book is your family's life. One more step and I burn it.","angry"],
        ["vex","VEX","Bakar aja. Utangnya sudah kubayar pakai malam ini.","Burn it. I already paid the debt with tonight.","angry"]],
  clear=[["landlord","THE LANDLORD","Kau... benar-benar bebas sekarang, Vex...","You... are truly free now, Vex...","hurt"],
         ["vex","VEX","Buku utang terbakar. Adikku bebas. Aku bebas.","The debt book burns. My sister is free. I am free.","happy"]]),
]
VEX_ENDING=[["vex","VEX","Pulang, Dek. Malam ini lampu rumah kita nyala terus.","I'm coming home, sis. Tonight our lights stay on.","happy"],
            ["vex","VEX","Lampu Padam selesai. Shift baruku: jaga keluarga sendiri.","The Blackout is finished. My new shift: protecting my own family.","smug"]]

VOICES={"kai":"avocado_v2:ronan","vex":"avocado_v2:rumi","spike":"avocado_v2:hubert",
 "cobra":"avocado_v2:vincent","gorate":"avocado_v2:briggs","bruno":"avocado_v2:bud",
 "warden":"avocado_v2:magnus","cutter":"avocado_v2:Argue","landlord":"avocado_v2:vdc_22255"}
