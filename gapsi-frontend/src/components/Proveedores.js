import React, { useEffect, useMemo, useRef, useState } from "react";
import "./proveedores.css";
import axios from "axios";

const API = process.env.REACT_APP_API || "http://localhost:8080";

export default function Proveedores({ onBack }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  
  const [q, setQ] = useState({ nombre: "", razon: "", direccion: "" });

 
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  
  const [selected, setSelected] = useState(null);
  const [showViewer, setShowViewer] = useState(false);

  
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);


  const [highlightId, setHighlightId] = useState(null);
  const rowRefs = useRef({}); 

  async function load() {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API}/api/proveedores`, { params: { page: 0, size: 1000 } });
      const content = data.content ?? data;
      setItems(
        content.map((x) => ({
          id: x.id,
          nombre: x.nombre,
          razonSocial: x.razonSocial ?? x.razon_social ?? "",
          direccion: x.direccion ?? "",
        }))
      );
      setPage(0);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const n = q.nombre.toLowerCase().trim();
    const r = q.razon.toLowerCase().trim();
    const d = q.direccion.toLowerCase().trim();
    return items.filter(
      (x) =>
        x.nombre.toLowerCase().includes(n) &&
        x.razonSocial.toLowerCase().includes(r) &&
        x.direccion.toLowerCase().includes(d)
    );
  }, [items, q]);

  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const pageItems = filtered.slice(page * size, page * size + size);

  async function handleAdd(e) {
    e.preventDefault();
    const nombre = e.target.nuevoNombre.value.trim();
    const razonSocial = e.target.nuevaRazon.value.trim();
    const direccion = e.target.nuevaDireccion.value.trim();
    if (!nombre || !razonSocial || !direccion) return;

    await axios.post(`${API}/api/proveedores`, { nombre, razonSocial, direccion });
    e.target.reset();
    await load();
  }

  async function handleDelete(id) {
    if (!id) return;
    try {
      await axios.delete(`${API}/api/proveedores/${id}`);
      await load();
    } catch {
      
      setItems((prev) => prev.filter((x) => x.id !== id));
    }
  }

  function handleView(row) {
    setSelected(row);
    setShowViewer(true);
  }

  function handleDownload(row) {
    const text = `Proveedor: ${row.nombre}\nRazón Social: ${row.razonSocial}\nDirección: ${row.direccion}`;
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `proveedor-${row.nombre}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function handlePrintSelect() {
    if (!selected) {
      alert("Selecciona primero un proveedor (botón 👁️ Ver) para imprimir.");
      return;
    }
    const w = window.open("", "_blank");
    w.document.write(`
      <html><head><title>Impresión Proveedor</title></head>
      <body style="font-family:sans-serif;padding:20px">
        <h2>Proveedor</h2>
        <p><b>Nombre:</b> ${selected.nombre}</p>
        <p><b>Razón Social:</b> ${selected.razonSocial}</p>
        <p><b>Dirección:</b> ${selected.direccion}</p>
        <hr/><p style="font-size:12px">Impreso desde e-Commerce Gapsi</p>
      </body></html>
    `);
    w.print();
  }

  
  function openSearchModal() {
    setSearchResults(filtered);
    setShowSearch(true);
  }

  function locateRow(row) {
    setShowSearch(false);
    setHighlightId(row.id);
    
    const el = rowRefs.current[row.id];
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    
    setTimeout(() => setHighlightId((h) => (h === row.id ? null : h)), 3000);
  }

  const getDot = (row) => {
    const i = (row.nombre?.length ?? 0) % 3;
    return i === 0 ? "green" : i === 1 ? "yellow" : "red";
  };

  return (
    <div className="pv-shell">
      <header className="pv-topbar">
        <div className="pv-left">
          <img src="/assets/icon.png" alt="" />
          <h1>Administración de Proveedores</h1>
        </div>
        <div className="pv-actions">
          <button className="btn ghost" onClick={handlePrintSelect}>🖨️ Imprimir elemento</button>
          <button className="btn" onClick={onBack}>↩️ Volver</button>
        </div>
      </header>

      <section className="pv-card">
        
        <div className="pv-filters">
          <input placeholder="Buscar por nombre" onChange={(e) => setQ((s) => ({ ...s, nombre: e.target.value }))} />
          <input placeholder="Buscar por razón social" onChange={(e) => setQ((s) => ({ ...s, razon: e.target.value }))} />
          <input placeholder="Buscar por dirección" onChange={(e) => setQ((s) => ({ ...s, direccion: e.target.value }))} />
          <button className="btn primary" onClick={() => { setPage(0); openSearchModal(); }}>Buscar</button>
        </div>

        
        <form className="pv-add" onSubmit={handleAdd}>
          <input name="nuevoNombre" placeholder="Nuevo nombre" />
          <input name="nuevaRazon" placeholder="Nueva razón social" />
          <input name="nuevaDireccion" placeholder="Nueva dirección" />
          <button className="btn primary">Agregar</button>
        </form>

        
        <div className="pv-meta">
          <span>Total: {filtered.length}</span>
          <label>
            Tamaño página{" "}
            <select
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value));
                setPage(0);
              }}
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>

        
        <div className="pv-table">
          <table>
            <thead>
              <tr>
                <th>Estado</th>
                <th>Nombre</th>
                <th>Razón Social</th>
                <th>Dirección</th>
                <th className="th-actions">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5" className="loading">
                    Cargando…
                  </td>
                </tr>
              )}
              {!loading && pageItems.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty">
                    Sin resultados
                  </td>
                </tr>
              )}

              {!loading &&
                pageItems.map((row) => (
                  <tr
                    key={row.id}
                    ref={(el) => (rowRefs.current[row.id] = el)}
                    className={row.id === highlightId ? "hl" : ""}
                  >
                    <td>
                      <span className={`dot ${getDot(row)}`} />
                    </td>
                    <td>{row.nombre}</td>
                    <td className="clip">{row.razonSocial}</td>
                    <td className="clip">{row.direccion}</td>
                    <td className="actions">
                      <button title="Ver" onClick={() => handleView(row)}>
                        👁️
                      </button>
                      <button title="Descargar" onClick={() => handleDownload(row)}>
                        ⬇️
                      </button>
                      <button title="Eliminar" onClick={() => handleDelete(row.id)}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        
        <div className="pv-pager">
          <button onClick={() => setPage(0)} disabled={page === 0}>
            {"<<"}
          </button>
          <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
            {"<"}
          </button>
          <span className="current">{page + 1}</span>
          <button onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page >= pages - 1}>
            {">"}
          </button>
          <button onClick={() => setPage(pages - 1)} disabled={page >= pages - 1}>
            {">>"}
          </button>
        </div>
      </section>

      
      {showViewer && selected && (
        <div className="pv-modal" onClick={() => setShowViewer(false)}>
          <div className="pv-modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Detalle del Proveedor</h3>
            <p>
              <b>Nombre:</b> {selected.nombre}
            </p>
            <p>
              <b>Razón Social:</b> {selected.razonSocial}
            </p>
            <p>
              <b>Dirección:</b> {selected.direccion}
            </p>
            <div className="pv-modal-actions">
              <button className="btn ghost" onClick={() => handleDownload(selected)}>⬇️ Descargar</button>
              <button className="btn" onClick={() => setShowViewer(false)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      
      {showSearch && (
        <div className="pv-modal" onClick={() => setShowSearch(false)}>
          <div className="pv-modal-box pv-search" onClick={(e) => e.stopPropagation()}>
            <h3>Resultados de búsqueda ({searchResults.length})</h3>

            {searchResults.length === 0 ? (
              <p>No se encontraron coincidencias.</p>
            ) : (
              <div className="pv-search-list">
                {searchResults.slice(0, 50).map((row) => (
                  <div key={row.id} className="pv-search-item">
                    <div className="pv-search-text">
                      <b>{row.nombre}</b>
                      <span>{row.razonSocial}</span>
                      <small>{row.direccion}</small>
                    </div>
                    <div className="pv-search-actions">
                      <button className="btn primary" onClick={() => locateRow(row)}>Ubicar</button>
                      <button className="btn ghost" onClick={() => handleView(row)}>Ver</button>
                    </div>
                  </div>
                ))}
                {searchResults.length > 50 && <small>Mostrando los 50 primeros… refina la búsqueda para más precisión.</small>}
              </div>
            )}

            <div className="pv-modal-actions">
              <button className="btn" onClick={() => setShowSearch(false)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
