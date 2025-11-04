package com.gapsi.controller;

import com.gapsi.model.Proveedor;
import com.gapsi.service.ProveedorService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/proveedores")
public class ProveedorController {

  private final ProveedorService service;

  public ProveedorController(ProveedorService service) {
    this.service = service;
  }

  @GetMapping
  public Page<Proveedor> listar(@PageableDefault(size = 10) Pageable pageable) {
    return service.listar(pageable);
  }

  @PostMapping
  public Proveedor crear(@Valid @RequestBody Proveedor proveedor) {
    return service.crear(proveedor);
  }

  @DeleteMapping("/{id}")
  public void eliminar(@PathVariable Long id) {
    service.eliminar(id);
  }
}
