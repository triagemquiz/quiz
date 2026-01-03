
const perguntas = ['A criança se distrai facilmente com estímulos externos?', 'Tem dificuldade para concluir tarefas simples?', 'Esquece instruções com frequência?', 'Apresenta dificuldade de foco em atividades longas?', 'Fica inquieta mesmo quando deveria estar calma?', 'Corre ou sobe em móveis em momentos inadequados?', 'Tem dificuldade em esperar a sua vez?', 'Interrompe conversas frequentemente?', 'Fala excessivamente em situações inapropriadas?', 'Demonstra impulsividade nas decisões?', 'Tem dificuldade em seguir regras?', 'Apresenta explosões emocionais intensas?', 'Frustra-se com facilidade?', 'Tem dificuldade com mudanças de rotina?', 'Mostra resistência a novidades?', 'Prefere brincar sozinha com frequência?', 'Evita contato visual prolongado?', 'Tem dificuldade em compreender emoções alheias?', 'Repete comportamentos com frequência?', 'É muito sensível a sons, luzes ou texturas?', 'Tem dificuldade em organizar objetos?', 'Perde itens pessoais com frequência?', 'Demora para iniciar tarefas?', 'Parece não ouvir quando é chamada?', 'Tem dificuldade em planejar atividades simples?', 'Apresenta dificuldades sociais para a idade?', 'Tem dificuldade em manter amizades?', 'Evita atividades em grupo?', 'Tem dificuldade em expressar sentimentos?', 'Fica mentalmente cansada com facilidade?'];

const quiz = document.getElementById("quiz");

perguntas.forEach((p, i) => {
  quiz.innerHTML += `
  <div class="question">
    <p><strong>${i+1}. ${p}</strong></p>
    <label><input type="radio" name="q${i}" value="1"> Sim</label><br>
    <label><input type="radio" name="q${i}" value="0"> Não</label>
  </div>`;
});

function finalizarQuiz() {
  let score = 0;
  perguntas.forEach((_, i) => {
    const r = document.querySelector(`input[name="q${i}"]:checked`);
    if (r) score += Number(r.value);
  });

  localStorage.setItem("resultadoQuiz", score);
  window.location.href = "pagamento.html";
}
