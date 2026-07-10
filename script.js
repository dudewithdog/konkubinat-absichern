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

  box.className = "feedback";

  if (missing > 0) {
    box.innerHTML =
      "<h3>Noch nicht ganz.</h3>" +
      "<p>Es sind noch " + missing + " Frage" + (missing === 1 ? "" : "n") + " offen. Füll sie ruhig aus. Es geht nicht um richtig oder falsch, sondern um ehrlich.</p>" +
      "<p><strong>Erst anschauen. Dann entscheiden, was ihr wirklich regeln wollt.</strong></p>";
    scrollToBox(box);
    return;
  }

  if (unknown >= 4) {
    box.innerHTML =
      "<h3>Da hängt noch ziemlich viel in der Luft.</h3>" +
      "<p>Kein Drama. Aber bitte auch kein romantisches Weglächeln. Wenn mehrere Punkte unklar sind, lohnt sich ein Gespräch, bevor Auto, Konto, Wohnung oder Vorsorge dazukommen.</p>" +
      "<ul>" +
      "<li>Startet mit Eigentum und Kosten.</li>" +
      "<li>Legt Belege in einen gemeinsamen oder je eigenen Lebensordner.</li>" +
      "<li>Prüft Patientenverfügung und Vorsorgeauftrag separat.</li>" +
      "</ul>" +
      "<p><strong>Wenn ihr es wirklich nicht regeln wollt, ist auch das eine Entscheidung. Dann aber bitte bewusst.</strong></p>";
    scrollToBox(box);
    return;
  }

  if (unknown >= 2 || partial >= 3) {
    box.innerHTML =
      "<h3>Ihr habt schon etwas – aber noch keinen festen Boden.</h3>" +
      "<p>Ein paar Dinge sind offenbar geklärt, andere eher ungefähr. Genau dort entstehen später die berühmten Sätze: Ich dachte, das sei klar.</p>" +
      "<ul>" +
      "<li>Besprecht zuerst die Punkte mit Teilweise oder Keine Ahnung.</li>" +
      "<li>Macht für grössere Anschaffungen eine kurze schriftliche Vereinbarung.</li>" +
      "<li>Prüft Begünstigungen bei Pensionskasse, Säule 3a und Freizügigkeit.</li>" +
      "</ul>";
    scrollToBox(box);
    return;
  }

  if (clear >= 5) {
    box.innerHTML =
      "<h3>Schon ziemlich gut sortiert.</h3>" +
      "<p>Ihr habt offenbar vieles bereits geklärt. Jetzt kommt der weniger glamouröse Teil: schriftlich festhalten, Belege ablegen, Formulare aktuell halten.</p>" +
      "<ul>" +
      "<li>Prüft, ob eure Abmachungen auch belegbar sind.</li>" +
      "<li>Legt Kopien in den Lebensordner.</li>" +
      "<li>Schaut bei Stellenwechsel, Umzug oder grossem Kauf wieder darüber.</li>" +
      "</ul>";
    scrollToBox(box);
    return;
  }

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
      "<strong>Erst urteilen.</strong><br>Wähle A, B oder C. Sonst wird das Gericht etwas ratlos.";
    scrollToBox(result);
    return;
  }

  if (selected.value === correct) {
    result.className = "result show good";
  } else {
    result.className = "result show bad";
  }

  const baseText = {
    case1: "<strong>Richtig: C.</strong><br>Romantik ist kein Eigentumsnachweis. Bei grösseren Anschaffungen zählt, was vereinbart und belegbar ist.",
    case2: "<strong>Richtig: B.</strong><br>Liebe gibt Nähe. Nicht automatisch Entscheidungsmacht. Dafür braucht es klare Vorsorgedokumente.",
    case3: "<strong>Richtig: B.</strong><br>Gemeint ist nicht geregelt. Ohne Testament, Erbvertrag oder Begünstigung kann die Absicht ins Leere laufen."
  };

  const prefix = selected.value === correct
    ? ""
    : "<strong>Fast logisch gedacht – aber rechtlich zu kurz.</strong><br>";

  result.innerHTML = prefix + baseText[selected.name];
  scrollToBox(result);
}
