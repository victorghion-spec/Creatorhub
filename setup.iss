; ============================================================================
; Script do Inno Setup para criar instalador do CreatorHub
; ============================================================================
; IMPORTANTE: Gere o executável ANTES de criar o instalador:
;   cd C:\CreatorHub
;   .\gerar-executavel.ps1
; ============================================================================
; IMPORTANTE: Abra este arquivo diretamente no Inno Setup Compiler
; O script deve estar na pasta C:\CreatorHub
; ============================================================================

[Setup]
; ============================================================================
; INFORMAÇÕES DO APLICATIVO
; ============================================================================
AppId={{fb646330-fdc0-42dd-b20f-68032b5a42ac}}
; IMPORTANTE: Gere um GUID único em: https://www.guidgenerator.com/
; Formato: {XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX}
; Cole o GUID aqui sem as chaves externas: AppId={{SEU_GUID_AQUI}}

AppName=CreatorHub
AppVersion=1.0.0
AppPublisher=Creator Hub
AppPublisherURL=https://creatorhub.com
AppSupportURL=https://creatorhub.com/support
AppUpdatesURL=https://creatorhub.com/updates
AppReadmeFile={app}\README.txt

; ============================================================================
; CONFIGURAÇÕES DE INSTALAÇÃO
; ============================================================================
DefaultDirName={autopf}\CreatorHub
DefaultGroupName=CreatorHub
AllowNoIcons=yes
LicenseFile=
InfoBeforeFile=
InfoAfterFile=
OutputDir=installer
OutputBaseFilename=CreatorHub-Setup
SetupIconFile=C:\CreatorHub\Logo_Creator_Hub.ico
Compression=lzma
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=admin
ArchitecturesInstallIn64BitMode=x64
DisableProgramGroupPage=no
DisableReadyPage=no
DisableFinishedPage=no
DisableWelcomePage=no

; ============================================================================
; PERSONALIZAÇÃO VISUAL (Opcional - comente se não tiver os arquivos)
; ============================================================================
; Se você tem imagens BMP personalizadas, descomente as linhas abaixo:
; WizardImageFile=Logo_Creator_Hub.bmp
; WizardSmallImageFile=Logo_Creator_Hub.bmp
; Nota: WizardImageFile deve ser 164x314 pixels
;       WizardSmallImageFile deve ser 55x55 pixels

; ============================================================================
; IDIOMAS
; ============================================================================
[Languages]
Name: "portuguese"; MessagesFile: "compiler:Languages\Portuguese.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

; ============================================================================
; TAREFAS DO INSTALADOR
; ============================================================================
[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: checkedonce
Name: "quicklaunchicon"; Description: "{cm:CreateQuickLaunchIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked; OnlyBelowVersion: 6.1

; ============================================================================
; ARQUIVOS A SEREM INSTALADOS
; ============================================================================
; IMPORTANTE: Antes de compilar, você PRECISA gerar o executável primeiro!
; Execute: .\gerar-executavel.ps1
; O arquivo deve estar em: C:\CreatorHub\dist\CreatorHub.exe
; 
; Quando o executável existir, DESCOMENTE a linha abaixo:
; ============================================================================
[Files]
; ATENÇÃO: ANTES DE COMPILAR, VOCÊ PRECISA GERAR O EXECUTÁVEL!
; PASSO A PASSO:
; 1. Abra PowerShell
; 2. Execute: cd C:\CreatorHub
; 3. Execute: .\gerar-executavel.ps1
; 4. Aguarde o executável ser gerado em: C:\CreatorHub\dist\CreatorHub.exe
; 5. Volte aqui e DESCOMENTE a linha abaixo (remova o ponto-e-vírgula)
; 6. Compile o instalador novamente

; DESCOMENTE A LINHA ABAIXO APÓS GERAR O EXECUTÁVEL:
; Source: "C:\CreatorHub\dist\CreatorHub.exe"; DestDir: "{app}"; Flags: ignoreversion

; Ícone - SEMPRE incluir para que os atalhos funcionem:
Source: "C:\CreatorHub\Logo_Creator_Hub.ico"; DestDir: "{app}"; Flags: ignoreversion

; Arquivo temporário para permitir compilação (remova após adicionar o executável):
Source: "C:\CreatorHub\README.md"; DestDir: "{app}"; DestName: "README.txt"; Flags: ignoreversion

; Se você gerar outros arquivos necessários, adicione aqui:
; Source: "dist\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
; Arquivos estáticos (se necessário)
; Source: "public\*"; DestDir: "{app}\public"; Flags: ignoreversion recursesubdirs createallsubdirs
; README (opcional)
; Source: "README.md"; DestDir: "{app}"; DestName: "README.txt"; Flags: ignoreversion

; ============================================================================
; ÍCONES NO MENU INICIAR E DESKTOP
; ============================================================================
[Icons]
; Ícone de desinstalar (sempre disponível)
Name: "{group}\{cm:UninstallProgram,CreatorHub}"; Filename: "{uninstallexe}"

; Ícone no Menu Iniciar - SEMPRE criar
Name: "{group}\CreatorHub"; Filename: "{app}\CreatorHub.exe"; WorkingDir: "{app}"; IconFilename: "{app}\Logo_Creator_Hub.ico"

; Ícone na área de trabalho (se selecionado na instalação)
; Tasks: desktopicon significa que só cria se o usuário marcar na instalação
Name: "{autodesktop}\CreatorHub"; Filename: "{app}\CreatorHub.exe"; Tasks: desktopicon; WorkingDir: "{app}"; IconFilename: "{app}\Logo_Creator_Hub.ico"

; Ícone na barra de tarefas rápida (Windows 7 e anteriores)
Name: "{userappdata}\Microsoft\Internet Explorer\Quick Launch\CreatorHub"; Filename: "{app}\CreatorHub.exe"; Tasks: quicklaunchicon; WorkingDir: "{app}"; IconFilename: "{app}\Logo_Creator_Hub.ico"

; ============================================================================
; AÇÕES APÓS INSTALAÇÃO
; ============================================================================
; ATENÇÃO: Descomente a linha abaixo APÓS gerar o executável
[Run]
; DESCOMENTE A LINHA ABAIXO APÓS GERAR O EXECUTÁVEL:
; Filename: "{app}\CreatorHub.exe"; Description: "{cm:LaunchProgram,CreatorHub}"; Flags: nowait postinstall skipifsilent; WorkingDir: "{app}"

; ============================================================================
; CÓDIGO PERSONALIZADO (Verificações e Validações)
; ============================================================================
[Code]
var
  NodeMissing: Boolean;

function InitializeSetup(): Boolean;
var
  NodeVersion: String;
  ErrorCode: Integer;
begin
  Result := True;
  NodeMissing := False;
  
  // Verificar se Node.js está instalado (se necessário para execução)
  // Se você usar pkg ou electron, essa verificação pode não ser necessária
  // Descomente se precisar verificar Node.js:
  {
  if not RegQueryStringValue(HKLM, 'SOFTWARE\Node.js', 'Version', NodeVersion) then
  begin
    if not RegQueryStringValue(HKCU, 'SOFTWARE\Node.js', 'Version', NodeVersion) then
    begin
      NodeMissing := True;
      if MsgBox('Atenção: Node.js não foi detectado.' + #13#10 + #13#10 +
                'O CreatorHub requer Node.js para funcionar.' + #13#10 + #13#10 +
                'Deseja continuar a instalação mesmo assim?',
                mbConfirmation, MB_YESNO) = IDNO then
      begin
        ShellExec('open', 'https://nodejs.org/', '', '', SW_SHOWNORMAL, ewNoWait, ErrorCode);
        Result := False;
      end;
    end;
  end;
  }
end;

procedure CurStepChanged(CurStep: TSetupStep);
begin
  if CurStep = ssPostInstall then
  begin
    if NodeMissing then
    begin
      MsgBox('Instalação concluída!' + #13#10 + #13#10 +
             'Lembre-se: Você precisa instalar o Node.js' + #13#10 +
             'para o CreatorHub funcionar corretamente.' + #13#10 + #13#10 +
             'Baixe em: https://nodejs.org/',
             mbInformation, MB_OK);
    end;
  end;
end;

