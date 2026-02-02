 class User {
    constructor(name) {
        if (this.constructor === User) {
            throw new Error("Нельзя создать абстрактный класс User");
        }
        this.name = name;
    }
    getRole() {
        throw new Error("Метод getRole() должен быть реализован");
    }
 }
 class Student extends User {
    #status = "ничего не сдано";

    getRole() {
        return "Студент";
    }

    doAction() {
        if (this.#status = "ничего не сдано") {
            return "Задание уже отправлено";
        }
        this.#status = "задание отправлено";
        return "Студент сдал задание";
     }
     
     getStatus () {
        return this.#status;

    }
}
class EducationSystem {
    #user = null;
    #log = [];

    createUser(name, role) {
        if (role === "student") {
            this.#user = new Student(name);
        } else { 
            this.#user = new Teacher(name);
        }
        this.#addLog(`Создан пользователь: ${name} (${this.#user.getRole()})`);
    }
    performAction() {
        if (!this.#user) {
            return "Сначала создайте пользователя";
        }
        const time = new Date().toLocaleTimeString();
        this.#addLog(`${this.#user.getRole()}: ${result}`);
        return result;
    }    
    #addLog(text) {
        const time = new Date().toLocaleTimeString();
        this.#addLog.push(`[${time}] ${text}`);
    }

    getLog() {
        return this.#log.join(" | ");
    }
}
const system = new EducationSystem();

function createUser() {
    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;
    const out = document.getElementById("out").value;

    if (!name) {
        out.textContent = "Введите имя";
        return;
    }
    const user = system.createUser(name, role);
    out.textContent = `Пользователь создан: ${user.getRole}`;
}
function doAction() {
    document.getElementById("out").textContent = system.performAction();
}
function showLog() {
    document.getElementById("out").textContent = system.getLog();
}