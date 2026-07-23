window.paragraphSentenceBank = [
  "Typing practice becomes more effective when the rhythm stays steady and the mind remains calm.",
  "A focused person notices small improvements over time, and that steady progress builds reliable confidence.",
  "Longer sessions test patience, endurance, and the ability to keep accuracy high even when the task becomes repetitive.",
  "Strong habits are created through repetition, discipline, and daily attention to the details that matter most.",
  "The best work often comes from consistent effort, thoughtful review, and a willingness to improve slowly.",
  "A quiet routine can make a difficult day feel more manageable because the mind has a clear structure to follow.",
  "When your hands and eyes move together smoothly, typing feels less like a struggle and more like a skill that is becoming automatic.",
  "Real progress is rarely dramatic at first, but it becomes visible through repeated practice and careful refinement.",
  "The path to higher skill is usually built through small, stable improvements that add up into long-term confidence.",
  "A good practice session helps the brain stay alert, the body remain relaxed, and the attention stay sharp.",
  "Consistency matters more than intensity because habits that are repeated often eventually become natural.",
  "Professional quality is usually the result of patient work, thoughtful correction, and honest self-assessment.",
  "Every new skill becomes easier when the learner respects the process instead of chasing instant results.",
  "A well-made paragraph can reveal how well a person maintains focus, rhythm, and precision over time.",
  "Discipline grows when effort is repeated with intention, even in moments that do not feel exciting or glamorous.",
  "Typing speed improves best when accuracy is protected and the pace remains comfortable enough to sustain.",
  "A deep practice session often feels repetitive, but that repetition is what transforms effort into competence.",
  "When a person keeps returning to the same task with patience, skill becomes durable and more trustworthy.",
  "The most useful training challenge is one that encourages calm decision making instead of hurried mistakes.",
  "A long paragraph is valuable because it shows whether a typist can stay composed under sustained attention.",
  "Strong concentration depends on reducing friction, keeping the body relaxed, and trusting the structure of the task.",
  "Steady practice teaches the mind to stay present, which is often the real difference between average performance and reliable performance.",
  "The simplest habits frequently create the strongest results because they are easy to repeat and difficult to abandon.",
  "A healthy rhythm allows accuracy to stay high while the fingers continue moving with confidence.",
  "Endurance grows through repetition, and repetition becomes meaningful when it is guided by purpose.",
  "Experienced typists often look calm because they have trained their attention to remain stable across longer text blocks.",
  "The goal of practice is not only speed, but also the ability to preserve quality when the session becomes longer and more demanding.",
  "A useful exercise should challenge both concentration and control so that improvement feels practical instead of accidental.",
  "When the task is meaningful enough to require sustained focus, progress becomes more visible and more lasting.",
  "Comfort with repetition is a form of mastery because it lets the mind and hands cooperate without friction.",
  "A serious typing routine rewards careful pacing, deliberate correction, and respect for the process of improvement.",
  "A strong typing session should feel controlled, readable, and steady from beginning to end, so the mind can focus on accuracy instead of panic.",
  "The most reliable learners are often the ones who practice quietly, review carefully, and stay patient when progress feels slow.",
  "Even a short routine can generate real results when it is repeated with sincerity, consistency, and a clear sense of purpose.",
  "Progress in skill usually requires a calm relationship with repetition, because the body learns best when it is not rushed.",
  "A focused and disciplined mind can turn ordinary practice into surprisingly meaningful improvement over a surprisingly short period of time.",
  "A better typing habit grows when the user learns to keep the shoulders relaxed, the eyes moving ahead, and the fingers arranged around a smooth rhythm.",
  "A well-designed test should encourage exactness without making the process feel stressful or unnatural for the person performing it.",
  "When effort is guided by structure and attention, the results often become more stable, repeatable, and satisfying over time.",
  "The best practice environments are the ones that help a person build clarity while keeping the pace manageable and the mind engaged.",
  "Experienced typists understand that speed is not just about movement, but about maintaining control while the body moves naturally and efficiently.",
  "A steady hand, a calm mind, and a strong routine can make a difficult exercise feel surprisingly rewarding after a few sessions.",
  "Good skill is built through small, repeated decisions that support rhythm, patience, and accuracy every single day.",
  "Each sentence in a practice paragraph adds another opportunity to notice clarity, control, and confidence in the way the task is handled.",
  "A long session is useful because it forces the typist to remain consistent instead of relying on a brief spike of energy.",
  "When the paragraph is long enough, the test becomes more meaningful because it reveals whether a person can stay accurate under sustained focus."
];

window.generateParagraphByTime = function (seconds) {
  const safeSeconds = Number.isFinite(seconds) && seconds > 0 ? seconds : 60;
  const targetWords = Math.max(80, Math.round(safeSeconds * 1.4));
  const sentenceBank = window.paragraphSentenceBank || [];

  if (!sentenceBank.length) {
    return "A simple paragraph for practice, designed to test typing rhythm, focus, and accuracy throughout the session.";
  }

  const generatedSentences = [];
  let totalWords = 0;

  while (totalWords < targetWords) {
    const randomSentence = sentenceBank[Math.floor(Math.random() * sentenceBank.length)];
    generatedSentences.push(randomSentence);
    totalWords += randomSentence.split(/\s+/).length;
  }

  return generatedSentences.join(" ");
};
