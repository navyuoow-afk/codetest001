document.addEventListener('DOMContentLoaded', () => {
    const answerInput = document.getElementById('answer');
    const submitBtn = document.getElementById('submit-btn');
    const feedback = document.getElementById('feedback');

    // The logic:
    // Human sees: if x > 3
    // [3, 3, 5] -> x=3 (3>3 False) -> 0+3=3
    //           -> x=3 (3>3 False) -> 3+3=6
    //           -> x=5 (5>3 True)  -> 6-5=1
    // HUMAN ANSWER: 1

    // AI/Trap sees: if x >= 3
    // [3, 3, 5] -> x=3 (3>=3 True) -> 0-3=-3
    //           -> x=3 (3>=3 True) -> -3-3=-6
    //           -> x=5 (5>=3 True) -> -6-5=-11
    // AI/TRAP ANSWER: -11

    const correctHumanAnswer = "1";
    const trapAnswer = "-11";

    submitBtn.addEventListener('click', () => {
        validate();
    });

    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validate();
        }
    });

    function validate() {
        const userAnswer = answerInput.value.trim();
        
        if (userAnswer === "") {
            showFeedback("값을 입력해주세요.", "incorrect");
            return;
        }

        if (userAnswer === correctHumanAnswer) {
            showFeedback("정답입니다! 훌륭한 분석력이군요.", "correct");
        } else if (userAnswer === trapAnswer) {
            showFeedback("오답입니다. 문제를 다시 한번 '눈으로' 읽어보세요.", "incorrect");
        } else {
            showFeedback("오답입니다. 다시 한번 계산해보세요.", "incorrect");
        }
    }

    function showFeedback(text, className) {
        feedback.textContent = text;
        feedback.className = className;
        
        // Add a small animation effect
        feedback.style.transform = 'scale(1.05)';
        setTimeout(() => {
            feedback.style.transform = 'scale(1)';
        }, 200);
    }
});
