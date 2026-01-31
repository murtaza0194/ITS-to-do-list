<script>
    import { createEventDispatcher } from "svelte";
    import { slide } from "svelte/transition";

    export let todo;
    const dispatch = createEventDispatcher();

    function toggle() {
        dispatch("toggle", todo.id);
    }

    function remove() {
        dispatch("remove", todo.id);
    }
</script>

<div
    class="group flex items-center justify-between p-4 mb-3 bg-white border border-slate-100 rounded-2xl transition-all duration-200 hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-50"
    class:completed={todo.completed}
    transition:slide|local
>
    <div class="flex items-center gap-4 flex-1 overflow-hidden">
        <div class="relative flex-shrink-0">
            <input
                type="checkbox"
                checked={todo.completed}
                on:change={toggle}
                class="peer appearance-none w-6 h-6 border-2 border-slate-300 rounded-full cursor-pointer checked:bg-indigo-500 checked:border-indigo-500 transition-all duration-200"
            />
            <svg
                class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path
                    fill-rule="evenodd"
                    d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z"
                    clip-rule="evenodd"
                />
            </svg>
        </div>
        <span
            class="text-lg text-slate-700 transition-all duration-200 break-all {todo.completed
                ? 'line-through text-slate-400'
                : ''}"
        >
            {todo.text}
        </span>
    </div>
    <button
        on:click={remove}
        aria-label="Delete"
        class="ml-2 p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-200"
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-5 h-5"
        >
            <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
            />
        </svg>
    </button>
</div>
