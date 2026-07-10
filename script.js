document.addEventListener("DOMContentLoaded", function () {
  const assessButton = document.getElementById("assessInventory");
  const resetButton = document.getElementById("resetInventory");

  if (assessButton) {
    assessButton.addEventListener("click", assessInventory);
  }

  if (resetButton) {
    resetButton.addEventListener("click", resetInventory);
  }

  document.querySelectorAll(".judge-button").forEach(function (button) {
    button.addEventListener("click", function () {
      judge(button);
    });
  });

  document.querySelectorAll("#finalChecklist input[type='checkbox']").forEach(function (box) {
    box.addEventListener("change", updateChecklistProgress);
  });

  updateChecklistProgress();
});

function scrollToBox(element) {
  if (!element) return;

  try {
    element.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (error) {
    element.scrollIntoView(false);
  }
}

function assessInventory() {
  const questions = ["q1", "q2", "q3", "q4", "q5", "q6"];
  let clear = 0;
  let partial = 0;
  let unknown = 0;
  let missing = 0;

  questions.forEach(function (name) {
    const selected = document.querySelector('input[name="' + name + '"]:checked');

    if (!selected) {
      missing += 1;
      return;
    }

    if (selected.value === "clear") clear += 1;
    if (selected.value === "partial") partial += 1;
    if (selected.value === "unknown") unknown += 1;
  });

  const box = document.getElementById("inventoryFeedback");
  if (!box) return;

  if (missing > 0) {
    box.className = "feedback neutral";
    box.innerHTML =
      "<h3>Noch nicht ganz.</h3>" +
      "<p>Es sind noch " + missing + " Frage" + (missing === 1 ? "" : "n") + " offen. Füll sie ruhig aus. Es geht nicht um richtig oder falsch, sondern um Orientierung.</p>";
    scrollToBox(box);
    return;
  }

  if (unknown >= 4) {
    box.className = "feedback attention";
    box.innerHTML =
      "<h3>Ihr habt mehrere offene Stellen gefunden.</h3>" +
      "<p>Das ist nicht falsch. Es zeigt nur, wo ihr als Erstes hinschauen könnt.</p>" +
      "<ul>" +
      "<li>Startet mit Eigentum und Kosten.</li>" +
      "<li>Legt Belege in einen gemeinsamen oder je eigenen Lebensordner.</li>" +
      "<li>Prüft Patientenverfügung und Vorsorgeauftrag separat.</li>" +
      "</ul>" +
      "<p><strong>Wenn ihr etwas bewusst nicht regeln wollt, ist auch das eine Entscheidung. Dann aber bewusst.</strong></p>";
    scrollToBox(box);
    return;
  }

  if (unknown >= 2 || partial >= 3) {
    box.className = "feedback neutral";
    box.innerHTML =
      "<h3>Ihr habt schon etwas – und ein paar Gesprächspunkte.</h3>" +
      "<p>Ein paar Dinge sind offenbar geklärt, andere noch ungefähr. Genau dafür ist diese Bestandsaufnahme da.</p>" +
      "<ul>" +
      "<li>Besprecht zuerst die Punkte mit Teilweise oder Keine Ahnung.</li>" +
      "<li>Macht für grössere Anschaffungen eine kurze schriftliche Vereinbarung.</li>" +
      "<li>Prüft Begünstigungen bei Pensionskasse, Säule 3a und Freizügigkeit.</li>" +
      "</ul>";
    scrollToBox(box);
    return;
  }

  if (clear >= 5) {
    box.className = "feedback good";
    box.innerHTML =
      "<h3>Schon ziemlich gut sortiert.</h3>" +
      "<p>Ihr habt offenbar vieles bereits geklärt. Jetzt kommt der praktische Teil: schriftlich festhalten, Belege ablegen, Formulare aktuell halten.</p>" +
      "<ul>" +
      "<li>Prüft, ob eure Abmachungen auch belegbar sind.</li>" +
      "<li>Legt Kopien in den Lebensordner.</li>" +
      "<li>Schaut bei Stellenwechsel, Umzug oder grossem Kauf wieder darüber.</li>" +
      "</ul>";
    scrollToBox(box);
    return;
  }

  box.className = "feedback good";
  box.innerHTML =
    "<h3>Solider Anfang.</h3>" +
    "<p>Es ist nicht alles offen, aber auch nicht alles geregelt. Nehmt die offenen Punkte als Gesprächsliste, nicht als Vorwurf.</p>" +
    "<p><strong>Eine gute Abmachung ist keine Misstrauenserklärung. Sie ist ein Geländer.</strong></p>";

  scrollToBox(box);
}

function resetInventory() {
  document.querySelectorAll('input[name="q1"], input[name="q2"], input[name="q3"], input[name="q4"], input[name="q5"], input[name="q6"]').forEach(function (input) {
    input.checked = false;
  });

  const box = document.getElementById("inventoryFeedback");

  if (box) {
    box.className = "feedback placeholder";
    box.innerHTML =
      "<h3>Auswertung erscheint hier.</h3>" +
      "<p>Füll die Bestandsaufnahme aus und drücke danach auf <strong>Bestandsaufnahme auswerten</strong>.</p>";
  }
}

function judge(button) {
  const card = button.closest(".case-card");
  if (!card) return;

  const correct = card.dataset.correct;
  const selected = card.querySelector('input[type="radio"]:checked');
  const result = card.querySelector(".result");

  if (!result) return;

  if (!selected) {
    result.className = "result show bad";
    result.innerHTML =
      "<strong>Erst ein Urteil wählen.</strong><br>Wähle A, B oder C. Danach erscheint die Auflösung.";
    scrollToBox(result);
    return;
  }

  if (selected.value === correct) {
    result.className = "result show good";
  } else {
    result.className = "result show bad";
  }

  const baseText = {
    case1: "<strong>Richtig: C.</strong><br>Bei grösseren Anschaffungen zählt, was vereinbart und belegbar ist. Eigentum wird nicht durch Erinnerung klarer.",
    case2: "<strong>Richtig: B.</strong><br>Nähe ist wichtig, ersetzt aber nicht automatisch eine Vertretungsregelung. Dafür braucht es klare Vorsorgedokumente.",
    case3: "<strong>Richtig: B.</strong><br>Im Konkubinat erbt die Partnerperson nicht automatisch. Wer absichern will, muss es regeln."
  };

  const prefix = selected.value === correct
    ? ""
    : "<strong>Verständlich gedacht – aber rechtlich zu kurz.</strong><br>";

  result.innerHTML = prefix + baseText[selected.name];
  scrollToBox(result);
}

function updateChecklistProgress() {
  const boxes = Array.from(document.querySelectorAll("#finalChecklist input[type='checkbox']"));
  const checked = boxes.filter(function (box) { return box.checked; }).length;
  const total = boxes.length;

  const text = document.getElementById("checkProgressText");
  const bar = document.getElementById("checkProgressBar");
  const feedback = document.getElementById("checklistFeedback");

  if (text) {
    text.textContent = checked + " von " + total + " Punkten abgehakt";
  }

  if (bar) {
    bar.style.width = total ? (checked / total * 100) + "%" : "0%";
  }

  if (!feedback) return;

  if (checked === 0) {
    feedback.textContent = "Fang mit einem Punkt an. Mehr braucht es für den ersten Schritt nicht.";
  } else if (checked < 4) {
    feedback.textContent = "Guter Anfang. Die offenen Punkte sind eure nächste Gesprächsliste.";
  } else if (checked < total) {
    feedback.textContent = "Ihr seid schon gut unterwegs. Jetzt noch die restlichen Punkte prüfen.";
  } else {
    feedback.textContent = "Alles abgehakt. Jetzt lohnt sich: Dokumente ablegen und jährlich kurz prüfen.";
  }
}
