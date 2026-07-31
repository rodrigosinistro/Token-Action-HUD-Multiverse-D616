# Migration Notes — Token Action HUD Multiverse D616 v0.1.13

## Objetivo

Atualizar o módulo **Token Action HUD Multiverse D616** para uso com **Foundry VTT v14**, mantendo a integração com o sistema **Multiverse-D616** e com o **Token Action HUD Core**.

## Pontos migrados

- `module.json` atualizado para Foundry VTT v14.
- `version` incrementada de `0.1.12` para `0.1.13`.
- `requiredCoreModuleVersion` alterado de `2.0` para `2.1`, requisito do Token Action HUD Core v2.1.x.
- `ChatMessage.create` atualizado para declarar `author`.
- Código de render/patch do HUD protegido para variações entre hooks de renderização e atualização do Token Action HUD Core.
- README e changelog atualizados.
- Powers passam sempre pelo `item.roll()` do sistema, restaurando custo de
  Focus, Concentração, alvos, dano, hooks e Controle de Turno.
- Fluxos remanescentes migrados de `core.rollMode` para `core.messageMode`.

## Requisitos de teste

Teste em uma cópia do mundo antes de usar em campanha.

Checklist sugerido:

1. Foundry VTT v14 instalado.
2. Sistema Multiverse-D616 v0.1.57 ou superior instalado.
3. Token Action HUD Core v2.1.x instalado e ativo.
4. socketlib instalado e ativo, se o Foundry não o ativar automaticamente via dependência do Core.
5. Token Action HUD Multiverse D616 v0.1.13 instalado e ativo.
6. Selecionar token de personagem e confirmar abas **ABILITIES** e **POWERS**.
7. Rolar uma habilidade.
8. Rolar um poder com habilidade configurada.
9. Passar o mouse sobre um poder e confirmar tooltip do Multiverse-D616.
10. Se o layout antigo persistir sem botões, usar **Settings → Token Action HUD Core → Reset Layout/Groups**.
