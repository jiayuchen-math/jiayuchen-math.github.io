function Div(el)
  if el.classes:includes('web-only') then return {} end
  local kinds = {definition=true,theorem=true,example=true,remark=true,proof=true,exercise=true}
  for _,kind in ipairs(el.classes) do
    if kinds[kind] and FORMAT:match('latex') then
      local blocks = {pandoc.RawBlock('latex','\\begin{review' .. kind .. '}')}
      for _,block in ipairs(el.content) do table.insert(blocks,block) end
      table.insert(blocks,pandoc.RawBlock('latex','\\end{review' .. kind .. '}'))
      return blocks
    end
  end
end

function Header(el)
  if el.level == 1 and FORMAT:match('latex') then
    return {pandoc.RawBlock('latex','\\clearpage'),el}
  end
end

function Image(el)
  el.attributes['width']='5.8in'
  return el
end
