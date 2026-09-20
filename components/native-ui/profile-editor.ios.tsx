import React from "react";
import {
  Button,
  Form,
  Host,
  Picker,
  Section,
  Text as SwiftText,
  TextField,
  Toggle,
  useNativeState,
} from "@expo/ui/swift-ui";
import {
  buttonStyle,
  controlSize,
  disabled,
  lineLimit,
  pickerStyle,
  tag,
  textFieldStyle,
} from "@expo/ui/swift-ui/modifiers";
import { ACCENT_OPTIONS } from "@/lib/accent-theme";
import type { NativeProfileEditorProps } from "@/components/native-ui/types";

export function NativeProfileEditor(props: NativeProfileEditorProps) {
  return <NativeProfileEditorForm key={props.formKey} {...props} />;
}

function NativeProfileEditorForm({
  displayName,
  bio,
  accentTheme,
  emailUpdatesEnabled,
  isSaving,
  saveLabel,
  onDisplayNameChange,
  onBioChange,
  onAccentThemeChange,
  onEmailUpdatesEnabledChange,
  onSubmit,
}: NativeProfileEditorProps) {
  const displayNameState = useNativeState(displayName);
  const bioState = useNativeState(bio);

  return (
    <Host
      matchContents={{ vertical: true }}
      style={{
        width: "100%",
        minHeight: 500,
        borderRadius: 26,
        overflow: "hidden",
      }}
    >
      <Form>
        <Section title={"Profile"}>
          <TextField
            text={displayNameState}
            placeholder={"Display name"}
            onTextChange={onDisplayNameChange}
            modifiers={[textFieldStyle("roundedBorder")]}
          />
          <TextField
            text={bioState}
            placeholder={"A short description for your account"}
            axis={"vertical"}
            onTextChange={onBioChange}
            modifiers={[textFieldStyle("roundedBorder"), lineLimit(4)]}
          />
        </Section>

        <Section title={"Preferences"}>
          <Picker
            label={"Accent Theme"}
            selection={accentTheme}
            onSelectionChange={(value) => {
              if (typeof value === "string") {
                onAccentThemeChange(value);
              }
            }}
            modifiers={[pickerStyle("segmented")]}
          >
            {ACCENT_OPTIONS.map((option) => (
              <SwiftText key={option.value} modifiers={[tag(option.value)]}>
                {option.label}
              </SwiftText>
            ))}
          </Picker>
          <Toggle
            isOn={emailUpdatesEnabled}
            label={"Email product updates"}
            onIsOnChange={onEmailUpdatesEnabledChange}
          />
        </Section>

        <Section footer={<SwiftText>Your profile persists to the Hono + tRPC backend.</SwiftText>}>
          <Button
            label={saveLabel}
            onPress={onSubmit}
            modifiers={[buttonStyle("borderedProminent"), controlSize("large"), disabled(isSaving)]}
          />
        </Section>
      </Form>
    </Host>
  );
}
