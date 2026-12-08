(function () {
  var viewport = document.getElementById("peek-viewport");
  var track = document.getElementById("peek-track");
  var shell = document.querySelector(".peek-shell");
  if (viewport && track) {
    var origSlides = Array.prototype.slice.call(track.querySelectorAll(".peek-slide"));
    var dots = Array.prototype.slice.call(document.querySelectorAll("#peek-dots .peek-dot"));
    var count = origSlides.length;

    // Clone 2 slides on each side so left/right peeks stay filled even on wide screens
    var headClones = [origSlides[count - 2].cloneNode(true), origSlides[count - 1].cloneNode(true)];
    var tailClones = [origSlides[0].cloneNode(true), origSlides[1].cloneNode(true)];
    headClones.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-hidden", "true"); });
    tailClones.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-hidden", "true"); });
    track.insertBefore(headClones[1], track.firstChild);
    track.insertBefore(headClones[0], track.firstChild);
    track.appendChild(tailClones[0]);
    track.appendChild(tailClones[1]);

    var allSlides = Array.prototype.slice.call(track.querySelectorAll(".peek-slide"));
    var offset = 2; // real slide 0 sits at track index 2
    var pos = offset;
    var jumping = false;

    function setTrackX(targetPos, animate) {
      var activeEl = allSlides[targetPos];
      var leftOffset = activeEl.offsetLeft - (viewport.clientWidth - activeEl.offsetWidth) / 2;
      if (!animate) {
        track.classList.add("is-snapping");
        updateActiveClasses(targetPos);
        track.style.transform = "translateX(" + (-leftOffset) + "px)";
        void track.offsetWidth;
        track.classList.remove("is-snapping");
      } else {
        updateActiveClasses(targetPos);
        track.style.transform = "translateX(" + (-leftOffset) + "px)";
      }
    }

    function updateActiveClasses(targetPos) {
      var realIdx = ((targetPos - offset) % count + count) % count;
      allSlides.forEach(function (el, i) { el.classList.toggle("is-active", i === targetPos); });
      dots.forEach(function (el, i) { el.classList.toggle("is-active", i === realIdx); });
    }

    function goToTrackPos(nextPos, animate) {
      if (jumping) return;
      pos = nextPos;
      setTrackX(pos, animate !== false);
      if (animate === false || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        normalizePos();
      }
    }

    function normalizePos() {
      if (pos >= offset + count) {
        jumping = true;
        pos = pos - count;
        setTrackX(pos, false);
        jumping = false;
      } else if (pos < offset) {
        jumping = true;
        pos = pos + count;
        setTrackX(pos, false);
        jumping = false;
      }
    }

    track.addEventListener("transitionend", function (e) {
      if (e.target === track && e.propertyName === "transform") {
        normalizePos();
      }
    });

    function stepBy(delta) {
      if (pos >= offset + count || pos < offset) normalizePos();
      goToTrackPos(pos + delta, true);
    }

    allSlides.forEach(function (el, trackIdx) {
      el.addEventListener("click", function () {
        if (trackIdx !== pos) goToTrackPos(trackIdx, true);
      });
    });
    dots.forEach(function (el) {
      el.addEventListener("click", function () {
        if (pos >= offset + count || pos < offset) normalizePos();
        var targetReal = Number(el.dataset.idx);
        var curReal = ((pos - offset) % count + count) % count;
        var diff = targetReal - curReal;
        if (diff > count / 2) diff -= count;
        if (diff < -count / 2) diff += count;
        goToTrackPos(pos + diff, true);
      });
    });
    document.getElementById("peek-prev").addEventListener("click", function () { stepBy(-1); });
    document.getElementById("peek-next").addEventListener("click", function () { stepBy(1); });
    if (shell) {
      shell.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { stepBy(-1); }
        else if (e.key === "ArrowRight") { stepBy(1); }
      });
    }
    window.addEventListener("resize", function () { setTrackX(pos, false); });
    goToTrackPos(offset, false);
  }

  var modal = document.getElementById("toolkit-modal");
  var closeBtn = document.getElementById("toolkit-modal-close");
  var titleEl = document.getElementById("toolkit-modal-title");
  var imgEl = document.getElementById("toolkit-modal-img");
  var descEl = document.getElementById("toolkit-modal-desc");
  var docEl = document.getElementById("toolkit-modal-doc");
  if (!modal) return;

  document.querySelectorAll("#features .card").forEach(function (card) {
    card.addEventListener("click", function () {
      titleEl.textContent = card.dataset.title || "";
      imgEl.src = card.dataset.img || "";
      imgEl.alt = card.dataset.alt || "";
      descEl.textContent = card.dataset.desc || "";
      docEl.href = card.dataset.docUrl || "https://guide.dalang.page/";
      docEl.innerHTML = (card.dataset.docLabel || "Read docs") + " &rarr;";
      modal.showModal();
    });
  });

  closeBtn.addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.close();
  });
})();
