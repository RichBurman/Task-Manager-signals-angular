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

    // A public version of tasks (read-only outside this service)
    readonly tasks = computed(() => this._tasks());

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