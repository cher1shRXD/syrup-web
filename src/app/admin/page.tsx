"use client";

import { useState, useEffect } from "react";
import { RouteMapping } from "@/types/route";

export default function Admin() {
  const [routes, setRoutes] = useState<RouteMapping[]>([]);
  const [newName, setNewName] = useState("");
  const [newPath, setNewPath] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPath, setEditPath] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [editError, setEditError] = useState("");

  const refetch = async () => {
    const res = await fetch("/api/routes");
    const data = await res.json();
    setRoutes(data);
  };

  useEffect(() => {
    fetch("/api/routes")
      .then((res) => res.json())
      .then((data) => setRoutes(data));
  }, []);

  const handleAddRoute = async () => {
    setError("");
    const res = await fetch("/api/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, path: newPath, targetUrl: newUrl }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }

    setNewName("");
    setNewPath("");
    setNewUrl("");
    refetch();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/routes/${id}`, { method: "DELETE" });
    refetch();
  };

  const handleStartEdit = (route: RouteMapping) => {
    setEditingId(route.id);
    setEditName(route.name);
    setEditPath(route.path);
    setEditUrl(route.targetUrl);
    setEditError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditPath("");
    setEditUrl("");
    setEditError("");
  };

  const handleSaveEdit = async (id: string) => {
    setEditError("");
    const res = await fetch(`/api/routes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName, path: editPath, targetUrl: editUrl }),
    });

    if (!res.ok) {
      const data = await res.json();
      setEditError(data.error);
      return;
    }

    handleCancelEdit();
    refetch();
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold text-neutral-900 mb-6">라우트 관리</h1>

        <div className="mb-8">
          <div className="flex gap-3 mb-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                setError("");
              }}
              placeholder="이름"
              className="w-28 px-3 py-2 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
            />
            <input
              type="text"
              value={newPath}
              onChange={(e) => {
                setNewPath(e.target.value);
                setError("");
              }}
              placeholder="경로"
              className="w-28 px-3 py-2 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
            />
            <input
              type="text"
              value={newUrl}
              onChange={(e) => {
                setNewUrl(e.target.value);
                setError("");
              }}
              placeholder="https://example.com"
              className="flex-1 px-3 py-2 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
            />
            <button
              onClick={handleAddRoute}
              className="px-4 py-2 text-sm bg-neutral-900 text-white rounded hover:bg-neutral-800"
            >
              추가
            </button>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>

        {routes.length === 0 ? (
          <p className="text-sm text-neutral-400">등록된 라우트가 없습니다</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-2 font-medium text-neutral-500">이름</th>
                <th className="text-left py-2 font-medium text-neutral-500">경로</th>
                <th className="text-left py-2 font-medium text-neutral-500">대상</th>
                <th className="text-right py-2 font-medium text-neutral-500"></th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.id} className="border-b border-neutral-100">
                  {editingId === route.id ? (
                    <>
                      <td className="py-2 pr-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => {
                            setEditName(e.target.value);
                            setEditError("");
                          }}
                          className="w-full px-2 py-1 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          type="text"
                          value={editPath}
                          onChange={(e) => {
                            setEditPath(e.target.value);
                            setEditError("");
                          }}
                          className="w-full px-2 py-1 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          type="text"
                          value={editUrl}
                          onChange={(e) => {
                            setEditUrl(e.target.value);
                            setEditError("");
                          }}
                          className="w-full px-2 py-1 text-sm border border-neutral-200 rounded focus:outline-none focus:border-neutral-400"
                        />
                        {editError && <p className="text-xs text-red-500 mt-1">{editError}</p>}
                      </td>
                      <td className="py-2 text-right">
                        <button
                          onClick={() => handleSaveEdit(route.id)}
                          className="text-neutral-600 hover:text-neutral-900 mr-3"
                        >
                          저장
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="text-neutral-400 hover:text-neutral-600"
                        >
                          취소
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-2">{route.name}</td>
                      <td className="py-2">
                        <span className="font-mono">{route.path}</span>
                      </td>
                      <td className="py-2 text-neutral-600 truncate max-w-xs">
                        {route.targetUrl}
                      </td>
                      <td className="py-2 text-right whitespace-nowrap">
                        <button
                          onClick={() => handleStartEdit(route)}
                          className="text-neutral-400 hover:text-neutral-600 mr-3"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDelete(route.id)}
                          className="text-neutral-400 hover:text-red-500"
                        >
                          삭제
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
