
const input = document.getElementById("inputBox");
const imgBox = document.getElementById("imgBox");
const qrImg = document.getElementById("qrCode");
const refresh = document.getElementById("refresh");



function qrCode() {
    if (input.value.length <= 0) {
        input.classList.add("error");
        setTimeout(() => {
            input.classList.remove("error");
        }, 1000);
    }
    else {

        let url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + input.value;

        qrImg.src = url;
        imgBox.classList.add("show");

    }
}

function clearData() {
    location.reload();

}



