
if (tokenRole !== "admin") {
        window.location.href = "/";
}

async function getKYCUsersListFull() {
    const data = await getKYCUsers();
	
    if (!data) return;

    const container = document.getElementById("users-list-full-container-body");
    container.innerHTML = "";

    data.forEach(user => {

        if (user.date_of_birth) {
            user.date_of_birth = new Date(user.date_of_birth).toLocaleDateString();
        }
        if (user.document_expire) {
            user.document_expire = new Date(user.document_expire).toLocaleDateString();
        }
        if (user.created_at) {
            user.created_at = new Date(user.created_at).toLocaleDateString();
        }
        if (user.updated_at) {
            user.updated_at = new Date(user.updated_at).toLocaleDateString();
        }
        if (user.verified_at) {
            user.verified_at = new Date(user.verified_at).toLocaleDateString();
        }
        if (user.rejected_at) {
            user.rejected_at = new Date(user.rejected_at).toLocaleDateString();
        }

        if (user.document_type === "national_id") {
            user.document_type = "National ID";
        } else if (user.document_type === "passport") {
            user.document_type = "Passport";
        } else if (user.document_type === "driving_license") {
            user.document_type = "Driving License";
        }

        const row = document.createElement("div");
        row.className = "users-list-full-row";
        row.innerHTML = `
            <div data-label="User ID"  >${user.id}</div>
			<div data-label="Username"  >${user.username}</div>
            <div data-label="Email">${user.email}</div>
            <div data-label="Active" style="text-transform: capitalize">${user.active ? 'Yes' : 'No'}</div>
            <div data-label="Role" style="text-transform: capitalize">${user.role}</div>
            <div data-label="KYC ID"  >${user.kyc_id}</div>
            <div data-label="Country"  >${user.country}</div>
            <div data-label="City"  >${user.city}</div>
            <div data-label="Postal Code"  >${user.postal_code}</div>
            <div data-label="Status" style="text-transform: capitalize">${user.status}</div>
            <div data-label="Address Line 1"  >${user.address_line1}</div>
            <div data-label="First Name"  >${user.first_name}</div>
            <div data-label="Last Name"  >${user.last_name}</div>
            <div data-label="Date Of Birth"  >${user.date_of_birth}</div>
            <div data-label="Nationality"  >${user.nationality}</div>
            <div data-label="Document Type"  >${user.document_type}</div>
            <div data-label="Document Country"  >${user.document_country}</div>
            <div data-label="Document Expire"  >${user.document_expire}</div>
            <div data-label="Document Path">${user.document_path}</div>
            <div data-label="Created At"  >${user.created_at}</div>
            <div data-label="Updated At"  >${user.updated_at}</div>
            <div data-label="Verified At"  >${user.verified_at}</div>
            <div data-label="Rejected At"  >${user.rejected_at}</div>
            <div data-label="Rejected Reason"  >${user.rejection_reason}</div>
            `;

        container.appendChild(row);
    });
}

async function deleteKYCUser() {
    const userIdToDelete = document.getElementById("delete-user-id").value;
    if (!userIdToDelete) {
        showToast("Please enter a user ID to delete your KYC information.", "error");
        return;
    }
    await KYCUserDelete(userIdToDelete);

}  

async function setUserActiveStatus() {
    const userIdToModify = document.getElementById("activeUserID").value;
    const activeStatus = document.getElementById("activeUser").value;
}


async function sendModifyUser() {
    const userIdToModify = document.getElementById("user_id_mod").value;
    const fieldToModify = document.getElementById("field").value;
    const valueToModify = document.getElementById("value").value;

    modifyUserKYC(userIdToModify, fieldToModify, valueToModify);
}

getKYCUsersListFull();