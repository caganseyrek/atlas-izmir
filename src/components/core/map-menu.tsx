"use client";

import { cn } from "cn";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import {
  Content,
  Group,
  Icon,
  Item,
  ItemIndicator,
  ItemText,
  Portal,
  Root,
  ScrollDownButton,
  ScrollUpButton,
  Trigger,
  Value,
  Viewport,
} from "radix-ui/select";

import { FlexBox } from "@/components/ui/flexbox";
import { Separator } from "@/components/ui/separator";

import { AboutDialog } from "@/components/about-dialog";

import { categories } from "@/data/generated";

import type { ICategory } from "@/types";

interface IMapMenuProps {
  all: ICategory[];
  selected: ICategory;
  setSelected: React.Dispatch<React.SetStateAction<ICategory>>;
}

export function MapMenu({ all, selected, setSelected }: IMapMenuProps) {
  return (
    <FlexBox
      direction="column"
      className="absolute top-4! left-4! z-1000 w-57.5 max-w-57.5 min-w-57.5 items-start gap-2 rounded-xl border border-gray-300 bg-gray-100 p-3 transition-all">
      <FlexBox align="middle_left" className="justify-between">
        <h1 className="text-2xl leading-none font-bold tracking-tight">Atlas</h1>
        <AboutDialog />
      </FlexBox>

      <Separator />

      <FlexBox direction="column" className="gap-1">
        <span className="font-medium">Kategoriler</span>
        <Root
          data-slot="select"
          value={selected.title}
          onValueChange={(title) => setSelected(categories.find((category) => category.title === title) ?? all[0])}>
          <Trigger
            data-slot="select-trigger"
            data-size="default"
            className={cn(
              "flex items-center justify-between",
              "h-8 w-full gap-1.5 rounded-md border border-gray-400 py-2 pr-2 pl-2.5 text-sm",
              "whitespace-nowrap transition-colors",
              "disabled:cursor-not-allowed disabled:opacity-50",

              "*:data-[slot=select-value]:line-clamp-1",
              "*:data-[slot=select-value]:flex",
              "*:data-[slot=select-value]:items-center",
              "*:data-[slot=select-value]:gap-1.5",

              "[&_svg]:pointer-events-none",
              "[&_svg]:shrink-0",
              "[&_svg:not([class*='size-'])]:size-4",
              "truncate",
            )}>
            <Value data-slot="select-value" placeholder="Kategori seçin..." />
            <Icon asChild>
              <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4" />
            </Icon>
          </Trigger>
          <Portal>
            <Content
              data-slot="select-content"
              position="popper"
              align="start"
              side="bottom"
              sideOffset={4}
              className={cn(
                "data-[state=open]:animate-in",
                "data-[state=open]:fade-in-0",
                "data-[state=open]:zoom-in-95",
                "data-[state=closed]:animate-out",
                "data-[state=closed]:fade-out-0",
                "data-[state=closed]:zoom-out-95",
                "origin-(--radix-select-content-transform-origin)",
                "slide-in-from-top-2",

                "relative z-2000 min-w-36",
                "max-h-(--radix-select-content-available-height)",
                "overflow-x-hidden overflow-y-auto rounded-xl",
                "translate-y-1 border border-gray-300 bg-gray-100 shadow-lg duration-100",
              )}>
              <ScrollUpButton
                data-slot="select-scroll-up-button"
                className={cn(
                  "z-10 flex cursor-default items-center justify-center bg-gray-100 py-1",
                  "[&_svg:not([class*='size-'])]:size-4",
                )}>
                <ChevronUpIcon />
              </ScrollUpButton>
              <Viewport className="h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width)">
                <Group data-slot="select-group" className="scroll-my-1 p-1.5">
                  {all.map((category) => (
                    <Item
                      key={category.title}
                      value={category.title}
                      data-slot="select-item"
                      className={cn(
                        "relative flex w-full items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm",
                        "cursor-default outline-hidden select-none",
                        "transition-colors duration-75 hover:cursor-pointer hover:bg-gray-300/60",

                        "[&_svg]:pointer-events-none",
                        "[&_svg]:shrink-0",
                        "[&_svg:not([class*='size-'])]:size-4",

                        "*:[span]:last:flex",
                        "*:[span]:last:items-center",
                        "*:[span]:last:gap-2",
                      )}>
                      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                        <ItemIndicator>
                          <CheckIcon className="pointer-events-none" />
                        </ItemIndicator>
                      </span>
                      <ItemText>
                        <div
                          className="size-3 shrink-0 rounded-full"
                          style={{ backgroundColor: category.colors.select }}
                        />
                        {category.title}
                      </ItemText>
                    </Item>
                  ))}
                </Group>
              </Viewport>
              <ScrollDownButton
                data-slot="select-scroll-down-button"
                className={cn(
                  "z-10 flex cursor-default items-center justify-center bg-gray-100 py-1",
                  "[&_svg:not([class*='size-'])]:size-4",
                )}>
                <ChevronDownIcon />
              </ScrollDownButton>
            </Content>
          </Portal>
        </Root>
      </FlexBox>
    </FlexBox>
  );
}
