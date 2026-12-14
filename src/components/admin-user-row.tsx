"use client";
import { useActionState } from "react";
import { updateUserAction } from "@/app/admin-actions";

export function AdminUserRow({ u }: { u: { id: string; displayName: string; email: string; role: string; plan: string; xp: number; createdAt: string } }) {
  const [state, action, pending] = useActionState(updateUserAction, undefined);
  return (
    <tr className="border-t border-line">
      <td className="py-2 pr-3">
        <div className="font-medium text-fg">{u.displayName}</div>
        <div className="text-xs text-subtle">{u.email}</div>
      </td>
      <td className="py-2 pr-3 text-fg-2">{u.xp.toLocaleString()}</td>
      <td className="py-2 pr-3 text-subtle">{u.createdAt}</td>
      <td className="py-2">
        <form action={action} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="userId" value={u.id} />
          <select name="role" defaultValue={u.role} className="h-9 rounded-lg border border-line bg-surface px-2 text-sm text-fg" aria-label="Role">
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
          <select name="plan" defaultValue={u.plan} className="h-9 rounded-lg border border-line bg-surface px-2 text-sm text-fg" aria-label="Plan">
            <option value="free">free</option>
            <option value="pro">pro</option>
          </select>
          <button disabled={pending} className="h-9 rounded-lg bg-surface-3 px-3 text-sm font-semibold text-fg hover:bg-surface-3">Save</button>
          {state?.ok && <span className="text-xs text-ok-700">Saved</span>}
          {state?.error && <span className="text-xs text-bad-700">{state.error}</span>}
        </form>
      </td>
    </tr>
  );
}
