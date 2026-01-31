<script>
    import { todos } from "../store.js";

    let text = "";

    function addTodo() {
        if (text.trim() === "") return;

        todos.update((currentTodos) => {
            return [
                ...currentTodos,
                {
                    id: Date.now(),
                    text: text,
                    completed: false,
                    createdAt: new Date(),
                },
            ];
        });
        text = "";
    }

    function handleKeydown(e) {
        if (e.key === "Enter") addTodo();
    }
</script>

<div class="flex gap-4 mb-8 relative">
    <input
        type="text"
        bind:value={text}
        placeholder="Add a new list..."
        on:keydown={handleKeydown}
        class="w-full px-6 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
    />
    <button
        on:click={addTodo}
        aria-label="Add Todo"
        class="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-6 h-6"
        >
            <path
                fill-rule="evenodd"
                d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z"
                clip-rule="evenodd"
            />
        </svg>
    </button>
</div>
