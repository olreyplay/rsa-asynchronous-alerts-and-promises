import React from "react";
import Swal from "sweetalert2";

function DeleteUserButton({ userId }) {
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action will permanently delete the user.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleting...",
        text: "Please wait while the user is being deleted.",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      try {
        await deleteUserFromServer(userId);

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "The user has been deleted successfully.",
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete the user.",
        });
        console.log(error ? error : "Error can't be detected");
      }
    }
  };

  return <button onClick={handleDelete}>Delete User</button>;
}

export default DeleteUserButton;

// Simulated async API call
async function deleteUserFromServer(userId) {
  return new Promise((resolve) => setTimeout(resolve, 1500));
}
