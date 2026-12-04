"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contact, interests } from "@/lib/content";

type Fields = {
  name: string;
  email: string;
  interest: string;
  message: string;
};

const empty: Fields = { name: "", email: "", interest: "", message: "" };

function validate(fields: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (fields.name.trim().length < 2) {
    errors.name = "Enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter an email address Rashad can reply to.";
  }
  if (!fields.interest) {
    errors.interest = "Choose how you want to get involved.";
  }
  if (fields.message.trim().length < 12) {
    errors.message = "Write a short note, at least a sentence.";
  }
  return errors;
}

function mailto(fields: Fields) {
  const subject = `Getting involved: ${fields.interest}`;
  const body = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Interest: ${fields.interest}`,
    "",
    fields.message.trim(),
  ].join("\n");
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [ready, setReady] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setReady(false);
      return;
    }
    setReady(true);
  }

  if (ready) {
    return (
      <div
        className="rounded-2xl border border-primary/20 bg-card p-6 shadow-sm"
        role="status"
      >
        <p className="font-heading text-2xl text-primary">Your note is ready.</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This page does not store or send the message itself. Open it in your
          email app and it will be addressed to {contact.email}.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-secondary p-4 text-sm whitespace-pre-wrap text-foreground">
          {`${fields.name.trim()} · ${fields.email.trim()}\n${fields.interest}\n\n${fields.message.trim()}`}
        </pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={mailto(fields)}>
            <Button className="h-11 px-5">Open in your email app</Button>
          </a>
          <Button
            variant="outline"
            className="h-11 px-5"
            onClick={() => {
              setReady(false);
              setFields(empty);
            }}
          >
            Write another note
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={fields.name}
            aria-invalid={Boolean(errors.name)}
            className="h-11 bg-card"
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            aria-invalid={Boolean(errors.email)}
            className="h-11 bg-card"
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? (
            <p className="text-sm text-destructive" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="interest">How would you like to get involved?</Label>
        <Select
          value={fields.interest || null}
          onValueChange={(value) => update("interest", value ?? "")}
        >
          <SelectTrigger
            id="interest"
            className="h-11 w-full bg-card"
            aria-invalid={Boolean(errors.interest)}
          >
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent
            align="start"
            alignItemWithTrigger={false}
            sideOffset={8}
          >
            {interests.map((interest) => (
              <SelectItem key={interest} value={interest}>
                {interest}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.interest ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.interest}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          value={fields.message}
          aria-invalid={Boolean(errors.message)}
          className="min-h-36 bg-card"
          placeholder="A neighborhood, a skill, or a question."
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>
      <Button type="submit" className="h-11 px-5">
        Prepare email
      </Button>
      <p className="text-sm text-muted-foreground">
        Prefer to write it yourself? Email{" "}
        <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        . Donations are arranged directly with Rashad. This form does not take
        payment.
      </p>
    </form>
  );
}
