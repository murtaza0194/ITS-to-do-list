import { writable } from 'svelte/store';

const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];

export const todos = writable(storedTodos);
export const filter = writable('all');

todos.subscribe((value) => {
    localStorage.setItem('todos', JSON.stringify(value));
});
