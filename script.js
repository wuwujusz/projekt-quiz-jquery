$(document).ready(function() {


    let currQuest = 0; 
    let points = 0; 
    let quests = [
        {
            content: "Który język służy do stylowania stron WWW?",
            answer: ["HTML", "CSS", "JavaScript", "PHP"],
            correct: 1 
        },
        {
            content: "Który znacznik HTML służy do wstawiania obrazka?",
            answer: ["< div >", "< p >", "< img >", "< a >"],
            correct: 2
        },
        {
            content: "Która biblioteka JavaScript ułatwia manipulację DOM?",
            answer: ["React", "jQuery", "Bootstrap", "Vue"],
            correct: 1
        }
    ];

//#####################################################################################################################################################

    function showQuest() {
        if (currQuest < quests.length) {
            let p = quests[currQuest];

            $("#quiz").fadeOut(200, function() {
                $("#quiz").html("");
                $("#quiz").append("<h2>" + p.content + "</h2>");

                for (let i = 0; i < p.answer.length; i++) {
                    $("#quiz").append(
                        "<label class='ans'><input type='radio' name='ans' value='" + i + "'> " + p.answer[i] + "</label><br>"
                    );
                }

                if (currQuest === quests.length - 1) {
                    $("#quiz").append("<button id='next'>Zakończ</button>");
                } else {
                    $("#quiz").append("<button id='next'>next</button>");
                }

                $("#quiz").fadeIn(200);
            });
        } else {
            showResult();
        }
    }

//#####################################################################################################################################################

    function checkAnswers() {
        let wybrana = $("input[name='ans']:checked").val();

        if (wybrana === undefined) {
            alert("Wybierz odpowiedź przed przejściem next!");
            return;
        }

        if (parseInt(wybrana) === quests[currQuest].correct) {
            points = points + 1;
        }

        currQuest = currQuest + 1;
        showQuest();
    }

//#####################################################################################################################################################

    function showResult() {
        $("#quiz").fadeOut(300, function() {
            $("#quiz").html("<h2>Koniec quizu!</h2>");
            $("#quiz").append("<p>Twój wynik: <strong>" + points + "</strong> z " + quests.length + "</p>");
            $("#quiz").append("<button id='restart'>Spróbuj ponownie</button>");
            $("#quiz").fadeIn(300);
        });
    }

//#####################################################################################################################################################

    $(document).on("click", "#next", function() {
        checkAnswers();
    });

//#####################################################################################################################################################

    $(document).on("click", "#restart", function() {
        currQuest = 0;
        points = 0;
        showQuest();
    });

    showQuest();

});
