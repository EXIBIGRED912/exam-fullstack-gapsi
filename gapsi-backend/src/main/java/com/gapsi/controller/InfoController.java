package com.gapsi.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class InfoController {

  @Value("${app.welcome}")
  private String welcome;

  @Value("${app.version}")
  private String version;

  @GetMapping("/api/info")
  public Map<String, String> info() {
    return Map.of("mensaje", welcome, "version", version);
  }
}
