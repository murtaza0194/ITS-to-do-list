<script>
    import Filter from "./components/Filters.svelte";
    import TodoInput from "./components/TodoInput.svelte";
    import TodoList from "./components/TodoList.svelte";
</script>

<main
    class="min-h-screen w-full flex justify-center items-start pt-20 px-4 bg-gray-50 font-sans"
>
    <div
        class="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
    >
        <header class="mb-8 text-left">
            <h1
                class="text-4xl font-extrabold text-slate-900 tracking-tight mb-2"
            >
                To Do List
            </h1>
            <p class="text-slate-500 font-medium">
                {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                })}
            </p>
        </header>

        <TodoInput />
        <Filter />
        <TodoList />
    </div>
</main>
