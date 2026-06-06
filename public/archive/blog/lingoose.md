---
title: lingoose
date: '2026-02-08'
excerpt: ''
tags:
  - '2026'
  - coding-comp
unlisted: false
---

# Coding Competition 2026: Dev Log

Here is my development log for my 2026 Premier Coding Competition submission. Linus Kang.

# Initial idea stage - 08/02/2026

After graduating Year 9 and getting the privilege to move to **Queensland Academies for Creative Industries** for 2026, I found myself studying **IB** for **11-12**.

However, during chinese class, I would have trouble understanding textbook questions, and remembering terms (we have around 20 words per week to memorise!), so I turned to platforms like duolingo and quizlet.

These applications are great for learning simple course materials, and revising with flash cards. However, they are pretty difficult to tailor to your own textbook. For example, Duolingo's platform is centred around their own specifically made courses for beginners, which were practically useless to me.

So I identified the problem and brainstormed a solution.

### The problem:
- Students struggle with remembering key phrases, words, orals, and writing sentences in Chinese.
- No easy revision application that can generate full practice exam-style questions for prep.
- Duolingo and Quizlet are extremely powerful applications for flashcards and learning materials, however it isn't tailored for your school textbook.

### My proposed solution:
- Create an AI powered application that uses OCR, and reasoning models to scan your school work, and textbook to create learning courses tailored to your learning materials.
- This application will allow you to upload all of your homework, textbooks, exam practice questions, and anything relevant to your Chinese curriculam, so the AI model can design a full revision course for studying.
- These courses will include sentence structuring, speaking oral tests, reading tests, etc.. The courses will be structured in a Duolingo class format that people are already familiar with.

Below was a rough idea of what I was trying to achieve:

![](/blog-assets/pcc26/brainstorm.png)

I decided to name the app **Lingoose** (pronounced *lin-goose*), and started developing a prototype.

# 16/02/2026 - First day of developing

| Feature | Details |
|----------|---------------------|
| Login & User Sessions       | Completed barebone application with user logins, database, and simple user settings. App is built w/ T3 Stack and my own [template](https://github.com/linuskang/next-template).    |

### Pictures:

![](/blog-assets/pcc26/pcc26-login-page.png)
![](/blog-assets/pcc26/login-email.png)

# 18/02/2026 - Prototyping Lesson UI & Structure

Started work on prototyping UI. I had a lot of inspiration from Duolingo's design style.

![](/blog-assets/pcc26/l1.png)
![](/blog-assets/pcc26/l2.png)
![](/blog-assets/pcc26/l3.png)
![](/blog-assets/pcc26/l4.png)
![](/blog-assets/pcc26/l5.png)
![](/blog-assets/pcc26/l6.png)

# 20/02/2026 - Prototyping AI features

| Feature | Details |
|----------|---------------------|
| TTS       | Completed TTS API for Lingoose. Will be used for saying questions and phrases out loud. https://tts-lingoose.lkang.au    |
| Speech Recog | Completed Speech Recognition API for Lingoose - Will be used for Oral Exams and pronounciation quizes. https://speaking-recog-lingoose.lkang.au |

### Speech Recognition API
The speech recognition API is extremely simple. It uses the **Cloudflare Workers AI API** to pipe in OpenAI's **Whisper** model that I use for speech analysis. I then deploy the worker on a endpoint (a microservice for the final app).

Here is a code sample:
```js
export default {
    async fetch(request, env) {

        // Your audio source. Example attached.
        const audioResponse = await fetch(
        'https://pub.lkang.au/SpeechTT/STTDemoChinese.m4a'
        );
        const blob = await audioResponse.arrayBuffer();

        const inputs = {
        audio: [...new Uint8Array(blob)]
        };

        // Run through Worker AI API
        const response = await env.AI.run('@cf/openai/whisper', inputs);

        // Return AI analysis
        return Response.json({ response });
    }
};
```

### TTS API

The TTS API follows the same design principles, but it uses a different model: **aura-2-en** by **deepgram**:

```js
export default {
    async fetch(request, env) {
        try {

        const text = "Hello, this is a sentence from Text-To-Speech.";

        // Call AI model
        const audioResponse = await env.AI.run("@cf/deepgram/aura-2-en", {
            text,
            container: "wav",
            encoding: "linear16",
            voice: "alloy",
        }, {
            returnRawResponse: true
        });

        // Return as .wav
        return new Response(audioResponse.body, {
            headers: {
            "Content-Type": "audio/wav",
            "Content-Disposition": "inline; filename=speech.wav"
            }
        });

        } catch (err) {
        return new Response(err, { status: 500 });
        }
    },
}
```

# That's where I'm currently up to. Stay tuned for more updates!

# 4/05/2026

Lingoose has been discontinued, check out Quacky for V2.