class Usuari {
    #id;

    constructor(name, email) {
        // Identificador únic
        this.#id = new Date().getTime().toString();

        this.name = name;
        this.email = email;
    }

    get id() {
        return `user-${this.#id}`;
    }

    get html() {
        return `
        <div id="${this.id}">
            <p>${this.name} (${this.email})</p>
            <button onclick='deleteUser("${this.id}")'>Eliminar ${this.name}</button>
        </div>
        `;
    }
}

class GestioUsuaris {
    #users;

    constructor() {
        this.#users = [];
    }

    addUser(user) {
        this.#users.push(user);

        document.getElementById("user-container").innerHTML += user.html;
    }

    getUserById(id) {
        let foundUser;

        this.#users.forEach((v, i) => {
            if(v.id === id) {
                foundUser = v;
                return;
            }
        });

        // Torna undefined si no l'ha trobat.
        return foundUser;
    }

    deleteUser(user) {
        document.getElementById(user.id).remove();

        this.#users = this.#users.filter((v, i, arr) => {
            return v.id !== user.id;
        });
    }
}

const gestio = new GestioUsuaris();

const name_input = document.getElementById("nameinput");
const email_input = document.getElementById("emailinput");

document.addEventListener("submit", (event) => {
    gestio.addUser(new Usuari(name_input.value, email_input.value));
    name_input.value = "";
    email_input.value = "";
    
    event.preventDefault();
});

function deleteUser(id) {
    gestio.deleteUser(gestio.getUserById(id));
}