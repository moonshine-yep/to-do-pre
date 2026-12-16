const defaultItems = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];
 
const STORAGE_KEY = "tasks";
 
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
 
function loadTasks() {
	const savedTasks = localStorage.getItem(STORAGE_KEY);
 
	if (savedTasks) {
		return JSON.parse(savedTasks);
	}
 
	return defaultItems;
}
 
function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");
 
	textElement.textContent = item;
 
	deleteButton.addEventListener("click", () => {
		clone.remove();
		const items = getTasksFromDOM();
		saveTasks(items);
	});
 
	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		const items = getTasksFromDOM();
		saveTasks(items);
	});
 
	editButton.addEventListener("click", () => {
		textElement.contentEditable = true;
		textElement.focus();
	});
 
	textElement.addEventListener("keydown", (evt) => {
		if (evt.key === "Enter") {
			evt.preventDefault();
			textElement.blur();
		}
	});
 
	textElement.addEventListener("blur", () => {
		textElement.contentEditable = false;
		const items = getTasksFromDOM();
		saveTasks(items);
	});
 
	return clone;
}
 
function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];
 
	itemsNamesElements.forEach((itemNameElement) => {
		tasks.push(itemNameElement.textContent);
	});
 
	return tasks;
}
 
function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
 
let items = loadTasks();
 
items.forEach((item) => {
	const itemElement = createItem(item);
	listElement.append(itemElement);
});
 
formElement.addEventListener("submit", (evt) => {
	evt.preventDefault();
 
	const taskText = inputElement.value.trim();
 
	if (taskText === "") {
		return;
	}
 
	const itemElement = createItem(taskText);
	listElement.prepend(itemElement);
 
	items = getTasksFromDOM();
	saveTasks(items);
 
	inputElement.value = "";
});
 