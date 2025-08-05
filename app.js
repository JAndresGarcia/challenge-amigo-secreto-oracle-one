// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const d = document;
let friends = [];
const input = d.getElementById('amigo');
const ul = d.getElementById('listaAmigos');
/**
 * Add a new friend to the friends list.
 * 
 * @returns {void}
 */
const addFriend = () => {
    const friendName = input.value.trim();
    if (friendName === '' || friendName === null) {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }

    friends.push(friendName);
    input.value = '';

    updateFriendsList();
};

/**
 * Update the friends list.
 *
 * @returns {void}
 */
const updateFriendsList = () => {
    ul.innerText = "";
    
    friends.forEach((friend) =>  {
        const li = d.createElement('li');
        li.innerText += friend
        ul.appendChild(li);
    });
}

console.log(friends);

input.onkeydown = (e) => {
    if (e.key === 'Enter') {
        addFriend();
    }
}

const randomFriend = () => {
    const randomFriend = friends[Math.floor(Math.random() * friends.length)];
    const li = d.createElement('li');
    li.innerText = randomFriend;
    result = d.getElementById('resultado');
    
    if(result.children.length > 0) {
        result.replaceChild(li, result.children[0]);
    } else {
        result.appendChild(li);
    }
}
