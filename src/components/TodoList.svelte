<script>
    import { todos, filter } from "../store.js";
    import TodoItem from "./TodoItem.svelte";
    import { flip } from "svelte/animate";

    $: filteredTodos = $todos.filter((todo) => {
        if ($filter === "active") return !todo.completed;
        if ($filter === "completed") return todo.completed;
        return true;
    });

    function toggleTodo(id) {
        todos.update((items) => {
            return items.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t,
            );
        });
    }

    function removeTodo(id) {
        todos.update((items) => items.filter((t) => t.id !== id));
    }
</script>

<div class="flex flex-col w-full">
    {#if filteredTodos.length === 0}
        <div class="py-12 text-center">
            <p class="text-slate-400 italic">No list found</p>
        </div>
    {:else}
        {#each filteredTodos as todo (todo.id)}
            <div animate:flip={{ duration: 300 }}>
                <TodoItem
                    {todo}
                    on:toggle={() => toggleTodo(todo.id)}
                    on:remove={() => removeTodo(todo.id)}
                />
            </div>
        {/each}
    {/if}
</div>
