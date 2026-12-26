# Correcção Codemagic — versão 1.2.2

## Erro observado
A compilação Android falhou na tarefa `:capacitor-android:compileDebugJavaWithJavac`
com `error: invalid source release: 21`.

## Causa
O workflow Codemagic seleccionava Java 17, enquanto o projecto Android/Gradle
solicitava a versão de linguagem Java 21.

## Correcção aplicada
- Actualizado o ambiente Codemagic de Java 17 para Java 21.
- Adicionado um passo `java -version` antes da compilação para tornar a versão
  efectiva visível no log.
- Actualizado o teste de configuração para impedir que o workflow volte a Java 17.

## Validação
A configuração foi verificada no pacote e os testes Node disponíveis foram executados.
A compilação APK tem de ser confirmada numa nova execução no Codemagic.
