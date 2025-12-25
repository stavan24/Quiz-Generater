 const quizData = [
            {
                question: "What is the capital of France?",
                options: ["London", "Paris", "Berlin", "Madrid"],
                answer: "Paris"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                answer: "Mars"
            },
            {
                question: "What is 2 + 2?",
                options: ["3", "4", "5", "6"],
                answer: "4"
            },
            {
                question: "Which language runs in a web browser?",
                options: ["Java", "C", "Python", "JavaScript"],
                answer: "JavaScript"
            },
            {
                question: "What year was JavaScript launched?",
                options: ["1996", "1995", "1994", "None of the above"],
                answer: "1995"
            },
            {
                question: "Who is the author of 'To Kill a Mockingbird'?",
                options: ["Harper Lee", "Mark Twain", "F. Scott Fitzgerald", "Ernest Hemingway"],
                answer: "Harper Lee"
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                answer: "Pacific Ocean"
            },
            {
                question: "What is the chemical symbol for water?",
                options: ["O2", "H2O", "CO2", "N2"],
                answer: "H2O"
            },
            {
                question: "Which country is home to the kangaroo?",
                options: ["New Zealand", "India", "Australia", "South Africa"],
                answer: "Australia"
            },
            {
                question: "What is the main ingredient in guacamole?",
                options: ["Tomato", "Onion", "Avocado", "Jalapeno"],
                answer: "Avocado"
            },
            {
                question: "What is the highest mountain in the world?",
                options: ["Mount Everest", "K2", "Mount Kilimanjaro", "Denali"],
                answer: "Mount Everest"
            },
            {
                question: "Which of the following is not a primary color?",
                options: ["Red", "Blue", "Green", "Yellow"],
                answer: "Green"
            },
            {
                question: "What is the square root of 64?",
                options: ["6", "7", "8", "9"],
                answer: "8"
            },
            {
                question: "In which year did the Titanic sink?",
                options: ["1912", "1905", "1918", "1923"],
                answer: "1912"
            },
            {
                question: "Which element has the chemical symbol 'Fe'?",
                options: ["Silver", "Iron", "Gold", "Lead"],
                answer: "Iron"
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Heart", "Liver", "Skin", "Brain"],
                answer: "Skin"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
                answer: "Leonardo da Vinci"
            },
            {
                question: "What is the currency of Japan?",
                options: ["Yuan", "Won", "Yen", "Dollar"],
                answer: "Yen"
            },
            {
                question: "What is the speed of light?",
                options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "1,000,000 km/s"],
                answer: "300,000 km/s"
            },
            {
                question: "Which animal is the 'King of the Jungle'?",
                options: ["Tiger", "Lion", "Bear", "Elephant"],
                answer: "Lion"
            }
        ];

        const questionElement = document.getElementById("question");
        const optionsElement = document.getElementById("options");
        const prevButton = document.getElementById("prev");
        const nextButton = document.getElementById("next");
        const submitButton = document.getElementById("submit");
        const resultElement = document.getElementById("result");
        const scoreElement = document.getElementById("score");
        const questionCounterElement = document.getElementById("question-counter");

        let currentQuestion = 0;
        let score = 0;
        let userAnswers = Array(quizData.length).fill(null);

        function loadQuestion() {
            const question = quizData[currentQuestion];
            questionElement.textContent = question.question;
            questionCounterElement.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            optionsElement.innerHTML = "";
            question.options.forEach((option) => {
                const optionElement = document.createElement("div");
                optionElement.classList.add("option");
                optionElement.textContent = option;
                
                if (userAnswers[currentQuestion] === option) {
                    optionElement.classList.add("selected");
                }
                
                optionElement.addEventListener("click", () => selectOption(optionElement, option));
                optionsElement.appendChild(optionElement);
            });

            updateButtons();
            resultElement.style.display = "none";
        }

        function selectOption(optionElement, option) {
            document.querySelectorAll(".option").forEach(el => {
                el.classList.remove("selected");
                el.classList.remove("correct");
                el.classList.remove("incorrect");
            });
            
            optionElement.classList.add("selected");
            userAnswers[currentQuestion] = option;
            
            if (currentQuestion === quizData.length - 1) {
                submitButton.disabled = false;
            } else {
                submitButton.disabled = true;
            }
        }

        function updateButtons() {
            prevButton.disabled = currentQuestion === 0;
            nextButton.disabled = currentQuestion === quizData.length - 1;
            
            submitButton.disabled = !(currentQuestion === quizData.length - 1 && userAnswers[currentQuestion] !== null);
        }

        function showResult() {
            const selectedOption = userAnswers[currentQuestion];
            const correctAnswer = quizData[currentQuestion].answer;
            
            const optionElements = document.querySelectorAll(".option");
            optionElements.forEach(el => {
                el.classList.remove("selected");
                if (el.textContent === correctAnswer) {
                    el.classList.add("correct");
                } else if (el.textContent === selectedOption) {
                    el.classList.add("incorrect");
                }
            });

            if (selectedOption === correctAnswer) {
                resultElement.textContent = "Correct! Great job!";
                resultElement.className = "result correct";
            } else {
                resultElement.textContent = `Incorrect. The correct answer was: ${correctAnswer}`;
                resultElement.className = "result incorrect";
            }
            resultElement.style.display = "block";
        }

        function showScore() {
            score = 0;
            for (let i = 0; i < quizData.length; i++) {
                if (userAnswers[i] === quizData[i].answer) {
                    score++;
                }
            }
            scoreElement.textContent = `You scored ${score} out of ${quizData.length}!`;
            scoreElement.style.display = "block";
        }

        prevButton.addEventListener("click", () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        });

        nextButton.addEventListener("click", () => {
            if (userAnswers[currentQuestion] !== null) {
                showResult();
                setTimeout(() => {
                    if (currentQuestion < quizData.length - 1) {
                        currentQuestion++;
                        loadQuestion();
                    }
                }, 1500); 
            } else {
                alert("Please select an option before moving to the next question.");
            }
        });

        submitButton.addEventListener("click", () => {
            if (userAnswers[currentQuestion] !== null) {
                showResult();
                setTimeout(() => {
                    showScore();
                    submitButton.disabled = true;
                    nextButton.disabled = true;
                    prevButton.disabled = true;
                }, 1500);
            } else {
                alert("Please select an option before submitting your answers.");
            }
        });

        loadQuestion();