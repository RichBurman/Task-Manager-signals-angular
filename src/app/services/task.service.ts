import { Injectable, signal, computed } from "@angular/core";

export interface Task {
    id: number;
    title: string;
    done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
    // The signal holding the array of tasks
    private _tasks = signal<Task[]>([]);

    // 🔹 Holds the current filter setting ("all", "done", or "todo")
    // This is a signal so when the filter changes, Angular knows to react.
    private _filter = signal<'all' | 'done' | 'todo'>('all');

    // 🔹 Computed signal: decides what tasks to show based on filter
    // - If filter is "done" → only return completed tasks
    // - If filter is "todo" → only return tasks not completed
    // - If filter is "all" → return everything
    // Whenever _tasks OR _filter changes, this recomputes automatically.
    readonly tasks = computed(() => {
        const filter = this._filter();   // current filter
        const all = this._tasks();       // all tasks

        if (filter === 'done') return all.filter(t => t.done);
        if (filter === 'todo') return all.filter(t => !t.done);
        return all; // default → show all tasks
    });

    // 🔹 Expose the current filter so components can display it if needed
    readonly filter = computed(() => this._filter());

    setFilter(newFilter: 'all' | 'done' | 'todo') {
        this._filter.set(newFilter);
    }

    // Add a new task to the list
    // - Takes a title (string) passed in from a component
    // - Creates a new Task object with a unique id and done=false
    // - Uses .update() with the spread operator to make a NEW array
    //   that includes all old tasks plus the new one
    addTask(title: string) {
        const newTask: Task = {
            id: Date.now(),
            title,
            done: false
        };
        this._tasks.update(tasks => [...tasks, newTask]);
    }

    // Toggle a task between done/undone
    // - Takes the id of the task to toggle
    // - Uses .map() to go through each task
    //   → if it's the right task: copy it and flip its done value (!done)
    //   → otherwise: return it unchanged
    // - Returns a NEW array where only that one task is updated
    toggleTask(id: number) {
        this._tasks.update(tasks =>
            tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)
        );
    }


    // Delete a task from the list
    // - Takes the id of the task to remove
    // - Uses .filter() to keep only tasks whose id does NOT match
    // - Returns a NEW array with that task removed
    // - Filter removes the one with the matching id

    deleteTask(id: number) {
        this._tasks.update(tasks => tasks.filter(t => t.id !== id));
    }

    //     Other useful array methods (besides map and filter)
    //     In Angular projects, you’ll often see these too:

    // .forEach()

    // Goes through each item in an array.

    // Doesn’t return a new array → just lets you “do something” with each item.

    // Example:

    // [1,2,3].forEach(n => console.log(n));


    // .find()

    // Finds the first item that matches a condition.

    // Returns that item (or undefined if none found).

    // Example:

    // [1,2,3].find(n => n > 1); // returns 2


    // .some()

    // Checks if at least one item passes a test.

    // Returns true or false.

    // Example:

    // [1,2,3].some(n => n > 2); // true


    // .every()

    // Checks if all items pass a test.

    // Returns true or false.

    // Example:

    // [1,2,3].every(n => n > 0); // true


    // .reduce()

    // Very powerful → lets you “reduce” an array into a single value (sum, average, object, etc).

    // Example:

    // [1,2,3].reduce((total, n) => total + n, 0); // 6


    // .sort()

    // Sorts items in the array.

    // ⚠️ Modifies the original array (unlike map/filter).

    // Example:

    // [3,1,2].sort(); // [1,2,3]

}