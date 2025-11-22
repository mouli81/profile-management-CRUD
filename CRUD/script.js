let profiles = JSON.parse(localStorage.getItem("profiles")) || [];

function saveProfile() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const role = document.getElementById("role").value;
    const editIndex = document.getElementById("profileIndex").value;


    if (!name || !email || !phone || !role) {
        alert("All fields are required!");
        return;
    }

    if (editIndex) {
        profiles[editIndex].name = name;
        profiles[editIndex].email = email;
        profiles[editIndex].phone = phone;
        profiles[editIndex].role = role;
    } else {
        const newProfile = {
            name,
            email,
            phone,
            role
        };
        profiles.push(newProfile);
    }

    localStorage.setItem("profiles", JSON.stringify(profiles));
    clearForm();
    loadProfiles();
}

function loadProfiles() {
    const tbody = document.querySelector("#profileTable tbody");
    tbody.innerHTML = "";

    profiles.forEach((profile, index) => {
        const row = `
            <tr>
                <td>${profile.name}</td>
                <td>${profile.email}</td>
                <td>${profile.phone}</td>
                <td>${profile.role}</td>
                <td>
                    <div class="action-buttons">
                        <button class="edit" onclick="editProfile(${index})">Edit</button>
                        <button class="delete" onclick="deleteProfile(${index})">Delete</button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editProfile(index) {
    const profile = profiles[index];

    document.getElementById("profileIndex").value = index;
    document.getElementById("name").value = profile.name;
    document.getElementById("email").value = profile.email;
    document.getElementById("phone").value = profile.phone;
    document.getElementById("role").value = profile.role;
}

function deleteProfile(index) {
    profiles.splice(index, 1);
    localStorage.setItem("profiles", JSON.stringify(profiles));
    loadProfiles();
}

function clearForm() {
    document.getElementById("profileIndex").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("role").value = "";
}

loadProfiles();
