const inputPengirim =
  document.getElementById("input-pengirim");

const inputPenerima =
  document.getElementById("input-penerima");

const inputPesan =
  document.getElementById("input-pesan");

const btnKirim =
  document.getElementById("btn-kirim");

const areaMessages =
  document.getElementById("area-messages");

let daftarPesan = [];

btnKirim.addEventListener("click", function () {

  const pengirim =
    inputPengirim.value.trim();

  const penerima =
    inputPenerima.value.trim();

  const pesan =
    inputPesan.value.trim();

  if (
    pengirim === "" ||
    penerima === "" ||
    pesan === ""
  ) {
    alert("Semua kolom harus diisi!");
    return;
  }

  daftarPesan.unshift({
    pengirim,
    penerima,
    pesan
  });

  inputPengirim.value = "";
  inputPenerima.value = "";
  inputPesan.value = "";

  tampilkanPesan();

});

function tampilkanPesan() {

  areaMessages.innerHTML = "";

  if (
    daftarPesan.length === 0
  ) {

    areaMessages.innerHTML = `
      <p class="empty-text">
        Belum ada pesan masuk 💭
      </p>
    `;

    return;
  }

  daftarPesan.forEach(
    (item, index) => {

      const kartu =
        document.createElement("div");

      kartu.className =
        "card-message";

      kartu.innerHTML = `

        <p>
          <strong>Pengirim:</strong>
          ${item.pengirim}
        </p>

        <p>
          <strong>Penerima:</strong>
          ${item.penerima}
        </p>

        <p>
          <strong>Pesan:</strong>
          ${item.pesan}
        </p>

        <button
          class="reply-btn"
        >
          Reply
        </button>

        <div
          class="reply-area"
        >

          <div class="reply-list">

            ${item.replies.map(
              reply => `
                <div class="reply-card">
                  <p>${reply}</p>
                </div>
              `
            ).join("")}

          </div>

        </div>
      `;

      areaMessages.appendChild(
        kartu
      );

      const tombolReply =
        kartu.querySelector(
          ".reply-btn"
        );

      tombolReply.addEventListener(
        "click",
        function () {

          bukaReply(index);

        }
      );

    }
  );
}

function tampilkanPesan() {

  areaMessages.innerHTML = "";

  if (daftarPesan.length === 0) {

    const kosong =
      document.createElement("p");

    kosong.className = "empty-text";

    kosong.textContent =
      "Belum ada pesan masuk";

    areaMessages.appendChild(kosong);

    return;
  }

  daftarPesan.forEach((item, index) => {

    const kartu =
      document.createElement("div");

    kartu.className = "card-message";

    kartu.innerHTML = `
      <p><strong>Pengirim:</strong> ${item.pengirim}</p>

      <p><strong>Penerima:</strong> ${item.penerima}</p>

      <p><strong>Pesan:</strong> ${item.pesan}</p>

      <button class="reply-btn">
        Reply
      </button>

      <div class="reply-area" id="reply-area-${index}"></div>
    `;

    areaMessages.appendChild(kartu);

    const tombolReply =
      kartu.querySelector(".reply-btn");

    tombolReply.addEventListener("click", function () {

      const areaReply =
        document.getElementById(`reply-area-${index}`);

      if (areaReply.innerHTML !== "") return;

      areaReply.innerHTML = `
        <textarea
          class="reply-input"
          placeholder="Tulis balasan..."
        ></textarea>

        <button class="kirim-reply">
          Kirim Reply
        </button>

        <div class="list-reply"></div>
      `;

      const btnKirimReply =
        areaReply.querySelector(".kirim-reply");

      const inputReply =
        areaReply.querySelector(".reply-input");

      const listReply =
        areaReply.querySelector(".list-reply");

      btnKirimReply.addEventListener("click", function () {

        const isiReply =
          inputReply.value.trim();

        if (isiReply === "") return;

        const divReply =
          document.createElement("div");

        divReply.className = "reply-card";

        divReply.innerHTML = `
          <p>${isiReply}</p>
        `;

        listReply.appendChild(divReply);

        inputReply.value = "";

      });

    });

  });

}