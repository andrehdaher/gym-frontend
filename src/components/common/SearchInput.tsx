import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder = "ابحث هنا...",
  className = "",
}: SearchInputProps) => {
  return (
    <div
      className={`relative flex h-[52px] items-center
                  rounded-md border border-border
                  bg-white transition-colors
                  focus-within:border-primary
                  focus-within:ring-1
                  focus-within:ring-primary
                  ${className}`}
    >
      <Search
        size={22}
        className="pointer-events-none absolute right-3 text-[#858E88]"
        aria-hidden="true"
      />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full w-full bg-transparent
                   pr-11 pl-10 text-lg font-semibold text-heading
                   outline-none placeholder:text-muted"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="مسح البحث"
          className="absolute left-3 text-muted
                     transition-colors hover:text-danger"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
