"use client";

import { deleteAccount } from "@/app/actions";

// Small "Delete my page" link at the foot of the dashboard.
export default function DeletePage() {
  return (
    <form
      action={deleteAccount}
      className="delete-page"
      onSubmit={(e) => {
        if (!confirm("Delete your page, timeline and all votes? This can't be undone.")) e.preventDefault();
      }}
    >
      <button className="link-btn">Delete my page</button>
    </form>
  );
}
