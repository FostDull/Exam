import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./components/Button";
import Input from "./components/Input";

const API_URL = "http://localhost:8000";

const Home = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [newRole, setNewRole] = useState({ name: "", description: "" });
  const [editingRole, setEditingRole] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await fetch(`${API_URL}/roles`);
      const data = await response.json();
      setRoles(data);
    } catch (error) {
      console.error("Error fetching roles:", error);
    }
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/roles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRole),
      });
      if (response.ok) {
        setNewRole({ name: "", description: "" });
        fetchRoles();
      }
    } catch (error) {
      console.error("Error creating role:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRole = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/roles/${editingRole.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingRole),
      });
      if (response.ok) {
        setEditingRole(null);
        fetchRoles();
      }
    } catch (error) {
      console.error("Error updating role:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRole = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este rol?")) return;
    try {
      await fetch(`${API_URL}/roles/${id}`, { method: "DELETE" });
      fetchRoles();
    } catch (error) {
      console.error("Error deleting role:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Gestión de Roles</h1>
          <Button onClick={() => navigate("/login")} variant="secondary">Cerrar Sesión</Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SECCIÓN 1: CREAR ROL */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
              Crear Nuevo Rol
            </h2>
            <form onSubmit={handleCreateRole} className="space-y-4">
              <Input
                label="Nombre del Rol"
                name="name"
                placeholder="Ej: Administrador"
                value={newRole.name}
                onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                required
              />
              <Input
                label="Descripción"
                name="description"
                placeholder="Descripción del rol..."
                value={newRole.description}
                onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
              />
              <Button type="submit" loading={loading} disabled={!newRole.name} className="w-full">
                Crear Rol
              </Button>
            </form>
          </section>

          {/* SECCIÓN 2: EDITAR ROL */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-amber-500 rounded-full"></span>
              Editar Rol
            </h2>
            {editingRole ? (
              <form onSubmit={handleUpdateRole} className="space-y-4">
                <Input
                  label="Nombre del Rol"
                  name="edit-name"
                  value={editingRole.name}
                  onChange={(e) => setEditingRole({ ...editingRole, name: e.target.value })}
                  required
                />
                <Input
                  label="Descripción"
                  name="edit-description"
                  value={editingRole.description}
                  onChange={(e) => setEditingRole({ ...editingRole, description: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Button type="submit" loading={loading} className="w-full">Guardar</Button>
                  <Button onClick={() => setEditingRole(null)} variant="secondary" className="w-full">Cancelar</Button>
                </div>
              </form>
            ) : (
              <div className="h-48 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl">
                <p className="text-slate-400">Selecciona un rol de la tabla para editar</p>
              </div>
            )}
          </section>
        </div>

        {/* SECCIÓN 3: VER ROLES (TABLA) */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
              Ver Roles Existentes
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">ID</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">Nombre</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">Descripción</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">Fecha</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {roles.length > 0 ? (
                  roles.map((role) => (
                    <tr key={role.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-600 font-medium">{role.id}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-900">{role.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{role.description || "-"}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(role.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-right space-x-2">
                        <button
                          onClick={() => setEditingRole(role)}
                          className="text-amber-600 hover:text-amber-700 font-semibold px-3 py-1 rounded-lg hover:bg-amber-50 transition-colors"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteRole(role.id)}
                          className="text-red-600 hover:text-red-700 font-semibold px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500 italic">
                      No se encontraron roles. ¡Crea el primero arriba!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
