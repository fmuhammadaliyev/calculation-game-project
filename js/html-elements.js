export const elParent = document.getElementById("parent");
export const elBoxes = elParent.querySelectorAll("div");
export const elQuestion = document.createElement("h1");

elQuestion.className =
  "text-3xl font-bold mb-6 text-center text-gray-800 col-span-4";
elParent.before(elQuestion);
