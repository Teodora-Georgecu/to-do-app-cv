

const darkModeSwitch = document.getElementById("darkModeSwitch");

if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeSwitch.checked = true;
}

darkModeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", darkModeSwitch.checked);
    localStorage.setItem(
        "darkMode",
        darkModeSwitch.checked ? "enabled" : "disabled"
    );
});




document.addEventListener("DOMContentLoaded", () => {

    
    const input = document.getElementById("add-notes");
    const addBtn = document.getElementById("add-btn");
    const notesContainer = document.getElementById("notes");
    const notesTitle = document.getElementById("notes-title");

    const undoBtn = document.getElementById("tab-2");
    const doneBtn = document.getElementById("tab-3");
    const redoBtn = document.getElementById("tab-1");

    let selectedIndex = null;
    let redoStack = [];


   /*storage*/
    function getNotes() {
        const data = JSON.parse(localStorage.getItem("notes")) || [];
        return data.map(n =>
            typeof n === "string" ? { text: n, done: false } : n
        );
    }

    function saveNotes(notes) {
        localStorage.setItem("notes", JSON.stringify(notes));
    }

   
    /*render notes*/
    function render() {
    const notes = getNotes();
    notesContainer.innerHTML = "";

    if (notes.length === 0) {
        notesTitle.style.display = "block";
        selectedIndex = null;
        return;
    }

    notesTitle.style.display = "none";

   notes.forEach((note, index) => {
    const p = document.createElement("p");
    p.textContent = note.text;
    p.classList.add("note-item");

    if (note.done) p.classList.add("done");


    p.addEventListener("click", () => {
        const notes = getNotes();
        notes[index].done = !notes[index].done;
        saveNotes(notes);
        render();
    });

    
    p.addEventListener("dblclick", (e) => {
        e.stopPropagation(); 
        const newText = prompt("Edit note:", note.text);
        if (newText !== null) {
            const notes = getNotes();
            notes[index].text = newText.trim();
            saveNotes(notes);
            render();
        }
    });

    notesContainer.appendChild(p);
});





}

    /*add notes*/
    function addNote() {
    const text = input.value.trim();
    if (!text) return;

    const notes = getNotes();
    notes.push({ text, done: false });

    redoStack = []; 

    saveNotes(notes);
    input.value = "";
    render();
}


   /*undo last note*/
    function undoLast() {
        const notes = getNotes();
        if (notes.length === 0) return;

        const lastNote = notes.pop();
        redoStack.push(lastNote);

        saveNotes(notes);
        render();
    }


    /*redo last note*/
    function redoLast() {
    if (redoStack.length === 0) return;

    const notes = getNotes();
    const note = redoStack.pop();

    notes.push(note);
    saveNotes(notes);
    render();
}



   /*toggle done.check all*/
   function toggleDone() {
    const notes = getNotes();
    if (notes.length === 0) return;

    const allDone = notes.every(n => n.done);

    notes.forEach(n => n.done = !allDone);

    saveNotes(notes);
    render();

}


   
    addBtn.addEventListener("click", addNote);
    input.addEventListener("keydown", e => {
        if (e.key === "Enter") addNote();
    });

    undoBtn.addEventListener("click", undoLast);
    doneBtn.addEventListener("click", toggleDone);
    redoBtn.addEventListener("click", redoLast);


    render();
});


    


