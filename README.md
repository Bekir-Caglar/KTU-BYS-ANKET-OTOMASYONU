# 🎓 KTÜ BYS Anket Otomasyonu (Bookmarklet)

Bu araç, **Karadeniz Teknik Üniversitesi Bilgi Yönetim Sistemi (BYS)** üzerindeki **"Yıl Sonu Ders Değerlendirme"** anketlerini **tek tıkla ve otomatik olarak doldurmanızı** sağlayan bir JavaScript bookmarklet’idir. Özellikle çok sayıda dersi olan öğrenciler için süreci ciddi şekilde hızlandırmak amacıyla geliştirilmiştir.

---

## ✨ Özellikler

* **Otomatik Puanlama:** Tüm anket sorularına en yüksek puan olan **5 Yıldız** verir.
* **Katılım Durumu:** Derse devam durumunu otomatik olarak **%80–89** olarak seçer.
* **Not Beklentisi:** Dersten beklenen notu **BA** olarak işaretler.
* **Görüş Bildirme:** Görüş / öneri alanına otomatik olarak **"." (nokta)** yazar.
* **Iframe & Frame Desteği:** BYS’nin iframe tabanlı mimarisinde sorunsuz çalışır.

---

## 🚀 Kurulum (Yer İmi / Bookmarklet Yöntemi)

En pratik yöntemdir. Bir kez kurduktan sonra her anket sayfasında **tek tık** yeterlidir.

1. Tarayıcınızın **Yer İmleri (Favoriler) Çubuğu**na sağ tıklayın.
2. **“Sayfa Ekle”** veya **“Yer İmi Ekle”** seçeneğini seçin.
3. Aşağıdaki bilgileri girin:

**İsim:**

```
KTÜ Anket Doldur
```

**Adres (URL):**

```javascript
javascript:(function(){function fill(d,w){var p=String.fromCharCode(37);d.querySelectorAll('.RadRating a[title="5"]').forEach(el=>{el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));el.click();el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));});try{var f=w.$find||$find;var c1=f("ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbDevamDurumu");if(c1){var i1=c1.get_items().toArray().find(x=>x.get_text().indexOf('80-89')>-1);if(i1)i1.select();else c1.set_text(p+'80-89');}var c2=f("ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbBeklenenNot");if(c2){var i2=c2.findItemByText("BA");if(i2)i2.select();else c2.set_text('BA');}}catch(e){var dI=d.getElementById("ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbDevamDurumu_Input");if(dI)dI.value=p+"80-89";var nI=d.getElementById("ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbBeklenenNot_Input");if(nI)nI.value="BA";}var g=d.getElementById("ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_txtGorus");if(g){g.value=".";g.dispatchEvent(new Event('input',{bubbles:true}));}}fill(document,window);document.querySelectorAll('iframe').forEach(f=>{try{fill(f.contentDocument,f.contentWindow);}catch(e){}});})();
```

---

## 🛠 Kullanım Rehberi

1. **KTÜ BYS** sistemine giriş yapın.
2. İlgili dersin **Anket** sayfasını açın.
3. Yer imlerine eklediğiniz **“KTÜ Anket Doldur”** butonuna **bir kez tıklayın**.
4. Alanların otomatik dolduğunu gördükten sonra **“Anket Kaydet”** butonuna basın.

---

## 💻 Alternatif: Konsoldan Çalıştırma

1. Anket sayfasındayken **F12** tuşuna basın.
2. **Console** sekmesine geçin.
3. Yukarıdaki JavaScript kodunu yapıştırın ve **Enter**’a basın.

---

## ⚠️ Önemli Notlar

* **İkinci Tıklama Gerekebilir:** Telerik `RadComboBox` bileşenleri bazen ilk çalıştırmada yüklenmeyebilir. Devam durumu veya not alanı boş kalırsa **bookmarklet’e bir kez daha tıklayın**.
* **Güvenlik:** Script yalnızca o an açık olan sayfadaki form alanlarını doldurur. Herhangi bir veri toplamaz veya dışarı göndermez.
* **Sorumluluk:** Bu araç zaman kazanmak için geliştirilmiştir. Akademik değerlendirmeleri bilinçli ve dürüst yapmak her zaman daha sağlıklıdır.

---

## 📄 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır.
