const quiz = [
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "フリオニール",
            "クラウド",
            "ティーダ",
            "セシル",
        ],
        correct:"セシル",
    },
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "aaaaaaaニール",
            "クラウド",
            "ティーダ",
            "セシル",
        ],
        correct:"セシル",
    },
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "フリオニール",
            "クラウド",
            "sssssss",
            "セシル",
        ],
        correct:"セシル",
    },
]

let quizIndex = 0;
const $button = document.getElementsByTagName("button");
let score = 0;

const setupQuiz = () => {
    document.getElementById("js-question").textContent = quiz[quizIndex].question;
    for (let buttonIndex = 0; buttonIndex < $button.length; buttonIndex++) {
    $button[buttonIndex].textContent = quiz[quizIndex].answers[buttonIndex];
    }
}
setupQuiz();


const clickHandler = (e) => {
    if(quiz[quizIndex].correct === e.target.textContent){
        window.alert("正解！");
        score++;
    } else {
        window.alert("不正解！");
    }
    
    quizIndex++;

    if (quizIndex < quiz.length) {
        setupQuiz();
    } else {
        window.alert("あなたの正解数は" + score + "/" + quiz.length + "です！")
    }
};

for (let handlerIndex = 0; handlerIndex < $button.length; handlerIndex++) {
    $button[handlerIndex].addEventListener("click", (e) => {
    clickHandler(e);
    })   
};



