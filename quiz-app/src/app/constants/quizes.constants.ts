import { questions } from "../models/shared.model";

export const quizes: questions[] = [
  {
    qnId: 1,
    qn: 'Which of the following is used to create a component in Angular?',
    answer: 1,
    options: ['@Injectable', '@Component', '@Directive', '@NgModule']
  },
  {
    qnId: 2,
    qn: 'Which command is used to create a new Angular project?',
    answer: 2,
    options: ['npm init angular', 'ng generate project', 'ng new project-name', 'ng create app']
  },
  {
    qnId: 3,
    qn: 'Which file contains the root module of an Angular app?',
    answer: 2,
    options: ['main.ts', 'index.html', 'app.module.ts', 'angular.json']
  },
  {
    qnId: 4,
    qn: 'Which of the following is used for two-way data binding?',
    answer: 2,
    options: ['{{ }}', '() binding', '[(ngModel)]', '[property]']
  },
  {
    qnId: 5,
    qn: 'Which lifecycle hook is called after the component is initialized?',
    answer: 2,
    options: ['ngDoCheck', 'ngAfterViewInit', 'ngOnInit', 'ngOnDestroy']
  }
]
