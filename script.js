javascript:(function () {

    function fill(documentRef, windowRef) {
        const percentChar = String.fromCharCode(37);

        // ⭐ Tüm sorulara 5 yıldız ver
        documentRef
            .querySelectorAll('.RadRating a[title="5"]')
            .forEach(el => {
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                el.click();
                el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
            });

        try {
            // Telerik RadComboBox API varsa
            const find = windowRef.$find || $find;

            const devamCombo = find(
                "ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbDevamDurumu"
            );

            if (devamCombo) {
                const item = devamCombo
                    .get_items()
                    .toArray()
                    .find(x => x.get_text().includes("80-89"));

                if (item) {
                    item.select();
                } else {
                    devamCombo.set_text(percentChar + "80-89");
                }
            }

            const notCombo = find(
                "ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbBeklenenNot"
            );

            if (notCombo) {
                const item = notCombo.findItemByText("BA");

                if (item) {
                    item.select();
                } else {
                    notCombo.set_text("BA");
                }
            }

        } catch (e) {
            // Fallback: input alanlarına direkt yaz
            const devamInput = documentRef.getElementById(
                "ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbDevamDurumu_Input"
            );

            if (devamInput) {
                devamInput.value = percentChar + "80-89";
            }

            const notInput = documentRef.getElementById(
                "ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_cmbBeklenenNot_Input"
            );

            if (notInput) {
                notInput.value = "BA";
            }
        }

        // Görüş alanı
        const gorus = documentRef.getElementById(
            "ctl00_ContentPlaceHolder1_ctrlOgrenciAnket1_txtGorus"
        );

        if (gorus) {
            gorus.value = ".";
            gorus.dispatchEvent(new Event("input", { bubbles: true }));
        }
    }

    // Ana sayfa
    fill(document, window);

    // Iframe içindekiler
    document.querySelectorAll("iframe").forEach(frame => {
        try {
            fill(frame.contentDocument, frame.contentWindow);
        } catch (e) {
            // cross-origin olabilir, sessiz geç
        }
    });

})();
