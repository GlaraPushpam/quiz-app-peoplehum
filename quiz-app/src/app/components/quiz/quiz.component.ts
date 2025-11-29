import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { quizes } from '../../constants/quizes.constants';

@Component({
  selector: 'app-quiz',
  imports: [MatIconModule, CommonModule],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss',
})
export class Quiz implements OnInit {
  /**
   * Storing quizes in a variable to be accessed in template
   */
  quizes = quizes;
  /**
   * Injecting Mat Snackbar
   */
  matSnackBar = inject(MatSnackBar);
  /**
   * To calculate user score
   */
  score = 0;
  /**
   * temporary variable to store current question number.
   */
  qnNo = signal(1);
  /**
   * Temporary variable to store current question.
   */
  currentQuestion = computed(() => quizes[this.qnNo() - 1]);
  /**
   * To store user's response for this quiz
   */
  userResponses: {
    id: number;
    answer: number | null;
    isCorrect: boolean;
    isSubmitted: boolean;
  }[] = []
  /**
   * To conditionally render score board when all questions are submitted.
   */
  displayScore = false;
  /**
   * Remaining time
   */
  timer = signal(60);
  /**
   * To store timeout
   */
  timerInterval: any;

  /**
   * Angular NgOnInit life cycle hook.
   */
  ngOnInit(): void {
    const savedQn = localStorage.getItem('current-qn');
    this.qnNo.set(savedQn ? +savedQn : 1);
    const savedScore = localStorage.getItem('current-score');
    this.score = savedScore ? +savedScore : 0
    const savedResponse = localStorage.getItem('user-response');
    this.userResponses = savedResponse ?
      JSON.parse(savedResponse) :
      quizes.map(qn => {
        return {
          id: qn.qnId,
          answer: null,
          isCorrect: false,
          isSubmitted: false
        }
      });

    const savedTime = localStorage.getItem('quiz-timer');
    if (savedTime) {
      this.timer.set(+savedTime);
    }

    this.startTimer();

  }

  /**
   * Function called to start timer
   */
  startTimer() {
    this.timerInterval = setInterval(() => {

      this.timer.set(this.timer() - 1);

      localStorage.setItem('quiz-timer', `${this.timer()}`);

      if (this.timer() <= 0) {
        clearInterval(this.timerInterval);
        this.autoSubmitQuiz();
      }

    }, 1000);
  }

  /**
   * Function called when timer expires
   */
  autoSubmitQuiz() {
    this.displayScore = true;
  }

  /**
   * Function to update the current question number.
   * @param count - count to increment the current question number
   */
  updateQnNumber() {
    this.qnNo.update(i => i + 1);
    this.saveToStorage()
  }

  /**
   * Function called when selecting an answer for a question.
   * @param val - answer selected
   */
  onSelectAnswer(val: number) {
    this.userResponses.find(res => res.id === this.qnNo())!.answer = val;
    this.saveToStorage()
  }

  /**
   * Function called when submitting an answer
   * @returns void
   */
  submitQuestion() {
    const userAns = this.userResponses.find(res => res.id === this.qnNo())!
    if (userAns.answer === null) {
      this.matSnackBar.open('Please select an answer before submitting', 'close', {
        duration: 1500
      })

      return
    }
    userAns.isSubmitted = true;
    userAns.isCorrect = userAns.answer === this.currentQuestion().answer;
    if (userAns.isCorrect) this.score++;

    if (this.qnNo() === quizes.length) {
      this.displayScore = true
    }

    this.saveToStorage()
  }

  /**
   * Function that updates local storage
   */
  saveToStorage() {
    localStorage.setItem('current-qn', `${this.qnNo()}`);
    localStorage.setItem('current-score', `${this.score}`);
    localStorage.setItem('user-response', JSON.stringify(this.userResponses));
  }

  /**
   * Function that is called when clicking restart quiz button
   */
  restartQuiz() {
    localStorage.removeItem('current-qn');
    localStorage.removeItem('current-score');
    localStorage.removeItem('user-response');

    this.qnNo.set(1);
    this.score = 0;
    this.displayScore = false;

    this.userResponses = quizes.map(q => ({
      id: q.qnId,
      answer: null,
      isCorrect: false,
      isSubmitted: false
    }));

    clearInterval(this.timerInterval)
    this.timer.set(60)
    localStorage.setItem('quiz-timer', `${this.timer()}`);
    this.startTimer()

    this.saveToStorage();
  }
}
