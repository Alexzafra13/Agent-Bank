// Guía IBAN: ventana de escritorio que muestra la guía (index.html incrustado).
#![windows_subsystem = "windows"]

use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoop},
    window::WindowBuilder,
};
use wry::WebViewBuilder;

const HTML: &str = include_str!("../index.html");
// Capturas reales (generadas con `node tools/capturas.mjs`), incrustadas en el .exe.
const CAPTURAS: &str = include_str!("../capturas/capturas.js");

/// La página carga capturas/capturas.js como archivo; dentro del .exe se incrusta en línea.
fn pagina() -> String {
    HTML.replace(
        "<script src=\"capturas/capturas.js\"></script><!--CAPTURAS-->",
        &format!("<script>{}</script>", CAPTURAS.replace("</script", "<\\/script")),
    )
}

fn main() -> wry::Result<()> {
    let event_loop = EventLoop::new();
    let window = WindowBuilder::new()
        .with_title("Guía IBAN · ¿Dónde está mi IBAN?")
        .with_inner_size(LogicalSize::new(1240.0, 800.0))
        .with_min_inner_size(LogicalSize::new(900.0, 640.0))
        .build(&event_loop)
        .expect("no se pudo crear la ventana");

    let _webview = WebViewBuilder::new()
        .with_html(pagina())
        .with_devtools(false)
        .build(&window)?;

    event_loop.run(move |event, _, control_flow| {
        *control_flow = ControlFlow::Wait;
        if let Event::WindowEvent { event: WindowEvent::CloseRequested, .. } = event {
            *control_flow = ControlFlow::Exit;
        }
    });
}

#[cfg(test)]
mod tests {
    use super::{pagina, HTML};

    #[test]
    fn html_incrustado_completo() {
        assert!(HTML.starts_with("<!DOCTYPE html>"));
        assert!(HTML.contains("const BANKS"));
        assert!(HTML.trim_end().ends_with("</html>"));
    }

    #[test]
    fn capturas_incrustadas() {
        let p = pagina();
        assert!(!p.contains("<!--CAPTURAS-->"), "no se ha sustituido la etiqueta de capturas");
        assert!(p.contains("window.CAPTURAS"));
    }
}
